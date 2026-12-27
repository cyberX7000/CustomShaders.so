\
#include <android/log.h>
#include <jni.h>
#include <EGL/egl.h>
#include <GLES2/gl2.h>

#define TAG "CustomGraphics"
#define LOGI(...) __android_log_print(ANDROID_LOG_INFO, TAG, __VA_ARGS__)
#define LOGE(...) __android_log_print(ANDROID_LOG_ERROR, TAG, __VA_ARGS__)

// Diagnostic scaffold only. This does not patch GTA SA or install render hooks.
// Do not add guessed FLA callbacks: their exact ABI must be verified against
// the matching Fastman92 plugin SDK/documentation first.

extern "C" JNIEXPORT jint JNICALL JNI_OnLoad(JavaVM* vm, void*) {
    JNIEnv* env = nullptr;
    if (vm->GetEnv(reinterpret_cast<void**>(&env), JNI_VERSION_1_6) != JNI_OK) {
        LOGE("JNI environment unavailable");
        return JNI_ERR;
    }
    LOGI("CustomGraphics diagnostic library loaded; no game hooks installed");
    return JNI_VERSION_1_6;
}

extern "C" __attribute__((visibility("default")))
const char* CustomGraphics_GetBuildStatus() {
    return "diagnostic-scaffold-no-render-hooks";
}


