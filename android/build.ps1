$ErrorActionPreference = 'Stop'
# Sign locally. Windows protects the random signing password for the current user.
$privateDir = Join-Path $HOME '.android\ByteQuest'
$env:BYTEQUEST_STORE = Join-Path $privateDir 'release.p12'
$credentialPath = Join-Path $privateDir 'release.xml'
if (!$env:ANDROID_BUILD_TOOLS) { $env:ANDROID_BUILD_TOOLS = Join-Path $env:ANDROID_HOME 'build-tools\35.0.0' }
if (!$env:ANDROID_JAR) { $env:ANDROID_JAR = Join-Path $env:ANDROID_HOME 'platforms\android-35\android.jar' }
if (!(Test-Path -LiteralPath $env:ANDROID_JAR) -or !(Test-Path -LiteralPath "$env:ANDROID_BUILD_TOOLS\aapt2.exe")) {
    throw 'Install Android platform 35 and Android build tools 35.0.0 or specify ANDROID_JAR and ANDROID_BUILD_TOOLS.'
}
if (!(Test-Path -LiteralPath $credentialPath)) {
    if (Test-Path -LiteralPath $env:BYTEQUEST_STORE) {throw 'Restore the original signing credential.'}
    New-Item -ItemType Directory -Path $privateDir -Force | Out-Null
    $bytes = New-Object byte[] 36
    $rng=[Security.Cryptography.RandomNumberGenerator]::Create()
    $rng.GetBytes($bytes)
    $rng.Dispose()
    $secret = ConvertTo-SecureString -String ([Convert]::ToBase64String($bytes)) -AsPlainText -Force
    [PSCredential]::new('bytequest',$secret) | Export-Clixml -LiteralPath $credentialPath
}
try {
    $env:BYTEQUEST_PASSWORD=(Import-Clixml -LiteralPath $credentialPath).GetNetworkCredential().Password
    if (!(Test-Path -LiteralPath $env:BYTEQUEST_STORE)) {
        & keytool -genkeypair -alias bytequest -keyalg RSA -keysize 3072 -sigalg SHA256withRSA -validity 14000 -dname "CN=ByteQuest Android" -storetype PKCS12 -keystore $env:BYTEQUEST_STORE -storepass:env BYTEQUEST_PASSWORD
        if ($LASTEXITCODE) {throw 'Signing key generation failed'}
    }
    & python -X utf8 "$PSScriptRoot\build.py"
    if ($LASTEXITCODE) {throw 'Android build failed'}
} finally {
    Remove-Item Env:\BYTEQUEST_PASSWORD -ErrorAction SilentlyContinue
}
