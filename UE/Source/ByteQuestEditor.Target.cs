using UnrealBuildTool;
public class ByteQuestEditorTarget : TargetRules
{
    public ByteQuestEditorTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Editor;
        DefaultBuildSettings = BuildSettingsVersion.Latest;
        IncludeOrderVersion = EngineIncludeOrderVersion.Latest;
        ExtraModuleNames.Add("ByteQuest");
    }
}
