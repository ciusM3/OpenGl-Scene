#version 410 core

in vec3 fPosition;
in vec3 fNormal;
in vec2 fTexCoords;

out vec4 fColor;

// fog
uniform int enableFog;
uniform float fogDensity;

//matrices
uniform mat4 model;
uniform mat4 view;
uniform mat3 normalMatrix;

// point lgiht
uniform vec3 lightPosEye;
uniform vec3 lightColorPoint;

//lighting
uniform vec3 lightDir;
uniform vec3 lightColorDir;

// textures
uniform sampler2D diffuseTexture;
uniform sampler2D specularTexture;

//components
vec3 ambient;
float ambientStrength = 0.2f;
vec3 diffuse;
vec3 specular;
float specularStrength = 0.5f;
float shininess = 32.0f;

float computeFog(vec4 fPosEye)
{
    float fragmentDistance = length(fPosEye.xyz);
    float fogFactor = exp(-pow(fragmentDistance * fogDensity, 2));
    return clamp(fogFactor, 0.0f, 1.0f);
}

void computePointLight(vec4 fPosEye, vec3 normalEye, vec3 viewDirN)
{
    float constant = 1.0f;
    float linear = 0.0045f;
    float quadratic = 0.0075f;

    vec3 lightDirN = normalize(lightPosEye - fPosEye.xyz);
    vec3 halfVector = normalize(lightDirN + viewDirN);

    float dist = length(lightPosEye - fPosEye.xyz);
    float att = 1.0f / (constant + linear * dist + quadratic * (dist * dist));

    ambient += att * ambientStrength * lightColorPoint;
    diffuse += att * max(dot(normalEye, lightDirN), 0.0f) * lightColorPoint;

    float specCoeff = pow(max(dot(normalEye, halfVector), 0.0f), shininess);
    specular += att * specularStrength * specCoeff * lightColorPoint;
}

void computeDirLight(vec3 normalEye, vec3 viewDirN)
{
    vec3 lightDirN = vec3(normalize(view * vec4(lightDir, 0.0f)));
    vec3 halfVector = normalize(lightDirN + viewDirN);

    ambient += ambientStrength * lightColorDir;
    diffuse += max(dot(normalEye, lightDirN), 0.0f) * lightColorDir;

    float specCoeff = pow(max(dot(normalEye, halfVector), 0.0f), shininess);
    specular += specularStrength * specCoeff * lightColorDir;
}

void main()
{
    ambient = vec3(0.0f);
    diffuse = vec3(0.0f);
    specular = vec3(0.0f);

    vec4 fPosEye = view * model * vec4(fPosition, 1.0f);
    vec3 normalEye = normalize(normalMatrix * fNormal);
    vec3 cameraPosEye = vec3(0.0f);
    vec3 viewDirN = normalize(cameraPosEye - fPosEye.xyz);

    // two light sources
    computePointLight(fPosEye, normalEye, viewDirN); // from a point source
    computeDirLight(normalEye, viewDirN); // ambiental

    ambient *= texture(diffuseTexture, fTexCoords).rgb;
    diffuse *= texture(diffuseTexture, fTexCoords).rgb;
    specular *= max(texture(specularTexture, fTexCoords).rgb, vec3(0.25f));

    vec3 color = min((ambient + diffuse) + specular, 1.0f);

    if (enableFog == 1) {
        float fogFactor = computeFog(fPosEye);
        vec3 fogColor = vec3(0.22f, 0.24f, 0.30f);
        vec3 finalColor = mix(fogColor, color, fogFactor);
        fColor = vec4(finalColor, 1.0f);
    } else {
        fColor = vec4(color, 1.0f);
    }
}