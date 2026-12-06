#version 410 core

in vec3 textureCoordinates;
out vec4 color;

uniform samplerCube skybox;
uniform int enableFog;
uniform float fogDensity;

void main()
{
    vec4 texColor = texture(skybox, textureCoordinates);

    if (enableFog == 1) {
        vec3 fogColor = vec3(0.22f, 0.24f, 0.30f);

        vec3 dir = normalize(textureCoordinates);
        float horizonDist = 1.0f / (max(dir.y, 0.0f) + 0.05f);
        float fogFactor = exp(-pow(horizonDist * (fogDensity * 0.4f), 2.0f));
        fogFactor = clamp(fogFactor, 0.0f, 1.0f);

        color = vec4(mix(fogColor, texColor.rgb, fogFactor), 1.0f);
    } else {
        color = texColor;
    }
}
