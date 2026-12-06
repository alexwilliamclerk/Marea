// Marea for Windows: one small program, built on macOS or Linux by installer/build-exe.sh (Zig).
//
//   Marea.exe       launcher. Sits in the project folder; double-click runs start-all.bat there,
//                   which adds Python / Node.js if missing and starts the three services.
//   MareaSetup.exe  installer: the same program with the project zip appended after it, followed by
//                   a 16-byte trailer (the 8 bytes "MAREAPK1", then the zip's size, little-endian).
//                   It writes the zip and the install script (install.ps1, a resource in the exe) to
//                   %TEMP%, lets PowerShell copy the project to %LOCALAPPDATA%\Marea (or the folder
//                   given as the first argument) and make the shortcuts, then starts Marea from there.
//
// No admin rights: everything goes into the user's own folders. Uses only kernel32 and shell32.
#define WIN32_LEAN_AND_MEAN
#ifndef UNICODE
#define UNICODE
#endif
#include <windows.h>
#include <shellapi.h>

#define INSTALL_SCRIPT 2          // RCDATA id of install.ps1 (marea.rc)
static const char MAGIC[8] = { 'M', 'A', 'R', 'E', 'A', 'P', 'K', '1' };
enum { PATH_CAP = 4096 };

/* ───────── Small helpers (no C runtime formatting, so wide strings behave the same everywhere) ───────── */

static void say(const char *utf8)
{
    DWORD written;
    HANDLE out = GetStdHandle(STD_OUTPUT_HANDLE);
    int n = MultiByteToWideChar(CP_UTF8, 0, utf8, -1, NULL, 0);
    wchar_t *w = HeapAlloc(GetProcessHeap(), 0, n * sizeof(wchar_t));
    if (!w) return;
    MultiByteToWideChar(CP_UTF8, 0, utf8, -1, w, n);
    if (!WriteConsoleW(out, w, (DWORD)(n - 1), &written, NULL)) WriteFile(out, utf8, (DWORD)lstrlenA(utf8), &written, NULL);
    HeapFree(GetProcessHeap(), 0, w);
}

static void sayw(const wchar_t *w)
{
    DWORD written;
    WriteConsoleW(GetStdHandle(STD_OUTPUT_HANDLE), w, (DWORD)lstrlenW(w), &written, NULL);
}

static void wait_key(void)
{
    char buf[8];
    DWORD got;
    say("Press Enter to close / 按回车键关闭……\r\n");
    ReadFile(GetStdHandle(STD_INPUT_HANDLE), buf, sizeof buf, &got, NULL);
}

static void cat(wchar_t *dst, const wchar_t *src)
{
    size_t n = (size_t)lstrlenW(dst);
    while (*src && n + 1 < PATH_CAP) dst[n++] = *src++;
    dst[n] = 0;
}

static void cat_num(wchar_t *dst, DWORD v)
{
    wchar_t tmp[16];
    int i = 15;
    tmp[i] = 0;
    do { tmp[--i] = (wchar_t)(L'0' + v % 10); v /= 10; } while (v);
    cat(dst, tmp + i);
}

// Runs a command line in this console window and waits for it. Returns its exit code (or -1).
static DWORD run(const wchar_t *cmdline, const wchar_t *cwd)
{
    static wchar_t buf[32768];
    STARTUPINFOW si;
    PROCESS_INFORMATION pi;
    DWORD code = (DWORD)-1;
    buf[0] = 0;
    lstrcpynW(buf, cmdline, 32768);
    ZeroMemory(&si, sizeof si);
    si.cb = sizeof si;
    if (!CreateProcessW(NULL, buf, NULL, NULL, FALSE, 0, NULL, cwd, &si, &pi)) return (DWORD)-1;
    WaitForSingleObject(pi.hProcess, INFINITE);
    GetExitCodeProcess(pi.hProcess, &code);
    CloseHandle(pi.hThread);
    CloseHandle(pi.hProcess);
    return code;
}

static BOOL write_all(HANDLE h, const void *data, DWORD size)
{
    DWORD done;
    return WriteFile(h, data, size, &done, NULL) && done == size;
}

/* ───────── Launcher ───────── */

static int launch(const wchar_t *dir)
{
    wchar_t bat[PATH_CAP] = L"";
    cat(bat, dir);
    cat(bat, L"\\start-all.bat");
    if (GetFileAttributesW(bat) == INVALID_FILE_ATTRIBUTES) {
        say("start-all.bat not found: Marea.exe must stay in the Marea project folder. / 没找到 start-all.bat：Marea.exe 要放在 Marea 项目文件夹里。\r\n");
        wait_key();
        return 1;
    }
    // start-all.bat opens one window per service and waits for a key at the end.
    return (int)run(L"cmd.exe /c start-all.bat", dir);
}

/* ───────── Installer ───────── */

// Size of the zip appended to this exe, or 0 when there is none (the launcher build).
static ULONGLONG payload_size(HANDLE self, ULONGLONG file_size)
{
    unsigned char trailer[16];
    LARGE_INTEGER at;
    DWORD got;
    ULONGLONG size = 0;
    int i;
    if (file_size < 16) return 0;
    at.QuadPart = (LONGLONG)(file_size - 16);
    if (!SetFilePointerEx(self, at, NULL, FILE_BEGIN) || !ReadFile(self, trailer, 16, &got, NULL) || got != 16) return 0;
    for (i = 0; i < 8; i++) if (trailer[i] != (unsigned char)MAGIC[i]) return 0;
    for (i = 7; i >= 0; i--) size = (size << 8) | trailer[8 + i];
    return size <= file_size - 16 ? size : 0;
}

static BOOL copy_payload(HANDLE self, ULONGLONG file_size, ULONGLONG size, const wchar_t *to)
{
    static unsigned char buf[1 << 20];
    LARGE_INTEGER at;
    BOOL ok = TRUE;
    HANDLE out = CreateFileW(to, GENERIC_WRITE, 0, NULL, CREATE_ALWAYS, FILE_ATTRIBUTE_TEMPORARY, NULL);
    if (out == INVALID_HANDLE_VALUE) return FALSE;
    at.QuadPart = (LONGLONG)(file_size - 16 - size);
    if (!SetFilePointerEx(self, at, NULL, FILE_BEGIN)) ok = FALSE;
    while (ok && size) {
        DWORD want = size > sizeof buf ? (DWORD)sizeof buf : (DWORD)size, got;
        if (!ReadFile(self, buf, want, &got, NULL) || got != want || !write_all(out, buf, got)) ok = FALSE;
        size -= want;
    }
    CloseHandle(out);
    return ok;
}

static BOOL write_script(const wchar_t *to)
{
    HRSRC res = FindResourceW(NULL, MAKEINTRESOURCEW(INSTALL_SCRIPT), MAKEINTRESOURCEW(10)); // RT_RCDATA
    HGLOBAL data = res ? LoadResource(NULL, res) : NULL;
    const void *bytes = data ? LockResource(data) : NULL;
    DWORD size = res ? SizeofResource(NULL, res) : 0;
    HANDLE out;
    BOOL ok;
    if (!bytes || !size) return FALSE;
    out = CreateFileW(to, GENERIC_WRITE, 0, NULL, CREATE_ALWAYS, FILE_ATTRIBUTE_TEMPORARY, NULL);
    if (out == INVALID_HANDLE_VALUE) return FALSE;
    ok = write_all(out, bytes, size);
    CloseHandle(out);
    return ok;
}

static int install(HANDLE self, ULONGLONG file_size, ULONGLONG size, const wchar_t *target)
{
    wchar_t dest[PATH_CAP] = L"", tmp[PATH_CAP] = L"", zip[PATH_CAP], script[PATH_CAP], cmd[PATH_CAP] = L"";
    DWORD code;
    int n;

    if (target && *target) {
        if (!GetFullPathNameW(target, PATH_CAP, dest, NULL)) dest[0] = 0;
    } else if (GetEnvironmentVariableW(L"LOCALAPPDATA", dest, PATH_CAP)) {
        cat(dest, L"\\Marea");
    }
    n = lstrlenW(dest);
    while (n > 3 && dest[n - 1] == L'\\') dest[--n] = 0;   // a trailing \ would escape the closing quote
    if (!n) { say("Cannot find where to install: LOCALAPPDATA is not set. / 找不到安装位置（LOCALAPPDATA）。\r\n"); wait_key(); return 1; }

    // English first, then Chinese: an English Windows console shows Chinese as boxes.
    say("Marea Setup / Marea 安装程序\r\n==============================\r\nInstalling to / 安装到: ");
    sayw(dest);
    say("\r\nNo administrator rights needed. If Marea is running, it will be closed first.\r\n"
        "To uninstall, delete this folder and the Marea shortcuts on the desktop and in the Start menu.\r\n"
        "（不需要管理员权限；如果 Marea 正在运行，会先把它关掉。卸载时删掉这个文件夹和桌面、开始菜单里的 Marea 快捷方式即可）\r\n\r\n");

    GetTempPathW(PATH_CAP, tmp);
    lstrcpyW(zip, tmp); cat(zip, L"MareaSetup-"); cat_num(zip, GetCurrentProcessId()); cat(zip, L".zip");
    lstrcpyW(script, tmp); cat(script, L"MareaSetup-"); cat_num(script, GetCurrentProcessId()); cat(script, L".ps1");
    if (!copy_payload(self, file_size, size, zip) || !write_script(script)) {
        say("Could not prepare the setup files: cannot write to the temp folder. / 准备安装文件失败（临时文件夹写不进去）。\r\n");
        DeleteFileW(zip);
        DeleteFileW(script);
        wait_key();
        return 1;
    }

    cat(cmd, L"powershell.exe -NoProfile -ExecutionPolicy Bypass -File \"");
    cat(cmd, script); cat(cmd, L"\" -Zip \""); cat(cmd, zip); cat(cmd, L"\" -Dest \""); cat(cmd, dest); cat(cmd, L"\"");
    code = run(cmd, NULL);
    DeleteFileW(zip);
    DeleteFileW(script);
    if (code != 0) {
        say("\r\nCopying the files failed, so Marea is not installed (the reason is shown above). / 复制文件时出错，安装没有完成。\r\n");
        wait_key();
        return 1;
    }

    say("\r\nStarting Marea now. The first start adds whatever is missing (Python, Node.js, backend packages);\r\n"
        "it needs the internet and takes a few minutes.\r\n"
        "现在启动。第一次会自动补齐缺少的 Python、Node.js 和后端依赖，需要联网，约几分钟。\r\n\r\n");
    return launch(dest);
}

/* ───────── Entry ───────── */

int main(void)
{
    wchar_t self_path[PATH_CAP];
    LARGE_INTEGER file_size;
    HANDLE self;
    ULONGLONG size;
    int argc = 0, result;
    wchar_t **argv = CommandLineToArgvW(GetCommandLineW(), &argc);

    SetConsoleOutputCP(CP_UTF8);
    SetConsoleTitleW(L"Marea");
    if (!GetModuleFileNameW(NULL, self_path, PATH_CAP)) return 1;

    self = CreateFileW(self_path, GENERIC_READ, FILE_SHARE_READ, NULL, OPEN_EXISTING, 0, NULL);
    if (self == INVALID_HANDLE_VALUE || !GetFileSizeEx(self, &file_size)) {
        say("Cannot read this program's own file. / 读不到程序本身的文件。\r\n");
        wait_key();
        return 1;
    }
    size = payload_size(self, (ULONGLONG)file_size.QuadPart);

    if (size) {
        result = install(self, (ULONGLONG)file_size.QuadPart, size, argc > 1 ? argv[1] : NULL);
    } else {
        wchar_t *slash = self_path + lstrlenW(self_path);
        while (slash > self_path && *slash != L'\\') slash--;
        *slash = 0;
        result = launch(self_path);
    }
    CloseHandle(self);
    if (argv) LocalFree(argv);
    return result;
}
