using UnrealBuildTool;
public class ByteQuest : ModuleRules
{
    public ByteQuest(ReadOnlyTargetRules Target) : base(Target)
    {
        PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
        PublicDependencyModuleNames.AddRange(new [] { "Core","CoreUObject","Engine","InputCore","Slate","SlateCore","Json","ProceduralMeshComponent","WebBrowser" });
    }
}
