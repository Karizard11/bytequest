using UnrealBuildTool;
public class ByteQuestTarget : TargetRules
{
    public ByteQuestTarget(TargetInfo Target) : base(Target)
    {
        Type = TargetType.Game;
        DefaultBuildSettings = BuildSettingsVersion.Latest;
        IncludeOrderVersion = EngineIncludeOrderVersion.Latest;
        ExtraModuleNames.Add("ByteQuest");
    }
}
