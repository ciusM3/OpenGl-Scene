cmake_minimum_required(VERSION 3.16)
project(OpenGL-Scene)

set(CMAKE_CXX_STANDARD 20)

add_executable(OpenGL-Scene
        main.cpp
        Camera.cpp
        Camera.hpp
        Mesh.cpp
        Mesh.hpp
        Model3D.cpp
        Model3D.hpp
        Shader.cpp
        Shader.hpp
        SkyBox.cpp
        SkyBox.hpp
        stb_image.cpp
        stb_image.h
        tiny_obj_loader.cpp
        tiny_obj_loader.h
        Window.cpp
        Window.h
)

set_target_properties(OpenGL-Scene PROPERTIES
        RUNTIME_OUTPUT_DIRECTORY "${CMAKE_SOURCE_DIR}"
)

target_compile_definitions(OpenGL-Scene PRIVATE GLM_ENABLE_EXPERIMENTAL)

target_link_libraries(OpenGL-Scene glfw GL GLEW)