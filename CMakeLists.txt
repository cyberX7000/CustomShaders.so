cmake_minimum_required(VERSION 3.22.1)
project(CustomGraphics LANGUAGES C CXX)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_library(plugin_CustomGraphics SHARED
    native/plugin.cpp
)

target_compile_options(plugin_CustomGraphics PRIVATE
    -Wall -Wextra -fvisibility=hidden
)

target_link_libraries(plugin_CustomGraphics
    android
    log
    EGL
    GLESv2
)
