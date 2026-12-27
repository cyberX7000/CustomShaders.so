# CustomGraphics — GitHub build project

Target: Android `arm64-v8a`, GTA SA Android 2.10 investigation.

## Build without installing NDK on your phone
1. Create a GitHub repository.
2. Upload the contents of this folder to the repository root.
3. Open **Actions** and run **Build Android ARM64 library** (or push to `main`).
4. Download the workflow artifact `CustomGraphics-arm64-diagnostic`.

## Important status
The resulting `.so` is a diagnostic native-library scaffold. It proves the Android
NDK build pipeline can produce an ARM64 shared library. It does NOT hook GTA SA,
does NOT implement active reflections/shadows/bloom in the game, and should NOT
be installed into `f92plugins` yet.

The shader files are prototypes. Water reflection needs a scene capture/render
target; dynamic shadows need integration with the game's shadow pipeline;
bloom and sharpening need a post-processing render pass.

The Fastman92 plugin callback ABI must be verified against the matching SDK/docs
before adding plugin entry points. Exporting guessed callback signatures could
crash the game. JNI_OnLoad alone does not establish FLA plugin compatibility.
