#include "QuestMode.h"
#include "Camera/CameraActor.h"
#include "Camera/CameraComponent.h"
#include "Engine/GameViewportClient.h"
#include "Engine/World.h"
#include "GameFramework/PlayerController.h"
#include "Kismet/GameplayStatics.h"
#include "Materials/MaterialInterface.h"
#include "ProceduralMeshComponent.h"
#include "SWebBrowser.h"
#include "WebBrowserModule.h"
#include "Serialization/JsonSerializer.h"
#include "Misc/Base64.h"
#include "Misc/FileHelper.h"
#include "HAL/FileManager.h"
#include "UnrealClient.h"

AQuestMode::AQuestMode()
{
    PrimaryActorTick.bCanEverTick = true;
    PrimaryActorTick.bStartWithTickEnabled = true;
    DefaultPawnClass = nullptr;
    HUDClass = nullptr;
}
void UQuestPort::Push(const FString& Data)
{
    if (Mode.IsValid()) Mode->Receive(Data);
}
UProceduralMeshComponent* AQuestMode::Part()
{
    auto* Mesh=NewObject<UProceduralMeshComponent>(Island);
    if (!Island->GetRootComponent()) Island->SetRootComponent(Mesh);
    else Mesh->SetupAttachment(Island->GetRootComponent());
    Mesh->SetCollisionEnabled(ECollisionEnabled::NoCollision);
    Mesh->SetCastShadow(false);
    Mesh->RegisterComponent();
    return Mesh;
}
void AQuestMode::StartPlay()
{
    Super::StartPlay();
    auto* PC=GetWorld()->GetFirstPlayerController();
    if (!PC || !GetWorld()->GetGameViewport()) return;
    Slot=FParse::Param(FCommandLine::Get(),TEXT("QuestTest"))?TEXT("QuestTest"):TEXT("Adventure");
    Profile=Cast<UQuestSave>(UGameplayStatics::LoadGameFromSlot(Slot,0));
    if (!Profile) Profile=NewObject<UQuestSave>(this);
    UE_LOG(LogTemp,Display,TEXT("Quest: loaded %d chars"),Profile->Progress.Len());
    for (const TCHAR* Name : {TEXT("Color"),TEXT("Light"),TEXT("valley"),TEXT("forest"),TEXT("harbor")})
    {
        FString Path=FString::Printf(TEXT("/Game/World/M_%s.M_%s"),Name,Name);
        Palette.Add(LoadObject<UMaterialInterface>(nullptr,*Path));
    }
    PC->bAutoManageActiveCameraTarget=false;
    Camera=GetWorld()->SpawnActor<ACameraActor>();
    auto* Lens=Camera->GetCameraComponent();
    Lens->SetProjectionMode(ECameraProjectionMode::Orthographic);
    Lens->SetConstraintAspectRatio(false);
    Lens->bOverrideAspectRatioAxisConstraint=true;
    Lens->SetAspectRatioAxisConstraint(AspectRatio_MaintainXFOV);
    Lens->bAutoCalculateOrthoPlanes=false;
    Lens->OrthoNearClipPlane=1;
    Lens->OrthoFarClipPlane=10000;
    auto& Post=Lens->PostProcessSettings;
    Post.bOverride_BloomIntensity=true;
    Post.BloomIntensity=.44f;
    Post.bOverride_ToneCurveAmount=true;
    Post.ToneCurveAmount=0;
    Post.bOverride_ExpandGamut=true;
    Post.ExpandGamut=0;
    Post.bOverride_VignetteIntensity=true;
    Post.VignetteIntensity=0;
    Post.bOverride_AutoExposureBias=true;
    Post.AutoExposureBias=0;
    PC->SetViewTarget(Camera);
    Island=GetWorld()->SpawnActor<AActor>();
    Island->SetRootComponent(NewObject<USceneComponent>(Island));
    Island->GetRootComponent()->RegisterComponent();
    Land=Part(); Sky=Part(); Pilot=Part(); Gate=Part(); Particles=Part(); Shadow=Part();
    for(int j=0;j<3;j++) Crystals.Add(Part());
    Gems={1,2,3};
    BuildScene();
    Render(0);
    Port=NewObject<UQuestPort>(this); Port->Mode=this;
    IWebBrowserModule::Get().GetSingleton();
    SAssignNew(Browser,SWebBrowser)
      .InitialURL(TEXT("about:blank")).ShowControls(false).ShowInitialThrobber(false)
      .SupportsTransparency(true).BackgroundColor(FColor::Transparent).BrowserFrameRate(60)
      .JSBindingsInMainFrameOnly(true)
      .OnLoadCompleted_Lambda([this](){ if(Browser.IsValid() && Browser->GetUrl().Contains(TEXT("index.html"))) Boot(); })
      .OnConsoleMessage_Lambda([](const FString& Msg,const FString&,int32 Line,EWebBrowserConsoleLogSeverity){
            UE_LOG(LogTemp,Display,TEXT("Quest UI %d %s"),Line,*Msg.Left(320));
      });
    Browser->BindUObject(TEXT("quest"),Port,true);
    GetWorld()->GetGameViewport()->AddViewportWidgetContent(Browser.ToSharedRef(),10);
    FString Page=FPaths::ConvertRelativePathToFull(FPaths::ProjectContentDir()/TEXT("UI/index.html"));
    FPaths::NormalizeFilename(Page);
    const FString Base=Page.StartsWith(TEXT("/")) ? TEXT("file://") : TEXT("file:///");
    Browser->LoadURL(Base+Page.Replace(TEXT("%"),TEXT("%25")).Replace(TEXT("#"),TEXT("%23")).Replace(TEXT("?"),TEXT("%3F")).Replace(TEXT(" "),TEXT("%20")));
    PC->SetShowMouseCursor(true);
    PC->SetInputMode(FInputModeUIOnly().SetLockMouseToViewportBehavior(EMouseLockMode::DoNotLock).SetWidgetToFocus(Browser));
}
void AQuestMode::Boot()
{
    if (Ready || !Browser.IsValid()) return;
    BootAge=0; UE_LOG(LogTemp,Display,TEXT("Quest boot %s"),*Browser->GetUrl());
    Browser->ExecuteJavascript(FString::Printf(TEXT("window.startQuest && window.startQuest('%s',%s);"),
      *FBase64::Encode(Profile->Progress),Slot==TEXT("QuestTest")?TEXT("true"):TEXT("false")));
}
void AQuestMode::Flush()
{
    if (!Dirty || !Profile) return;
    bool Ok=UGameplayStatics::SaveGameToSlot(Profile,Slot,0);
    Dirty=!Ok; SaveAge=0;
    if (Browser.IsValid()) Browser->ExecuteJavascript(Ok?TEXT("window.saved(true)"):TEXT("window.saved(false)"));
}
void AQuestMode::EndPlay(const EEndPlayReason::Type Reason)
{
    Flush();
    if(Browser.IsValid()){
        Browser->UnbindUObject(TEXT("quest"),Port,true);
        if (GetWorld()->GetGameViewport()) GetWorld()->GetGameViewport()->RemoveViewportWidgetContent(Browser.ToSharedRef());
        Browser.Reset();
    }
    Super::EndPlay(Reason);
}
void AQuestMode::Tick(float Delta)
{
    Super::Tick(Delta);
    if(!Camera || !Browser.IsValid()) return;
    if (!Ready && (BootAge+=Delta)>2) Boot();
    if (Dirty && (SaveAge+=Delta)>.32) Flush();
    Render(Delta);
}
void AQuestMode::Receive(const FString& Data)
{
    if(Data.Len()>6500000)return;
    TSharedPtr<FJsonObject> Obj;
    if(!FJsonSerializer::Deserialize(TJsonReaderFactory<>::Create(Data),Obj)||!Obj.IsValid())return;
    const FString Type=Obj->GetStringField(TEXT("cmd"));
    auto N=[&](const TCHAR* K){double X=0; Obj->TryGetNumberField(K,X);return FMath::IsFinite(X)?X:0.;};
    if(Type==TEXT("save")){
        Profile->Progress=Obj->GetStringField(TEXT("state"));
        Dirty=true; SaveAge=0;
    }else if(Type==TEXT("panel")){
        Panel=FVector4(N(TEXT("x")),N(TEXT("y")),FMath::Max(.1,N(TEXT("w"))),N(TEXT("h")));
    }else if(Type==TEXT("portfolio")){
        const FString Dir=FPaths::ConvertRelativePathToFull(FPaths::ProjectSavedDir()/TEXT("Portfolios"));
        IFileManager::Get().MakeDirectory(*Dir,true);
        const FString File=Dir/(TEXT("ByteQuest-")+FGuid::NewGuid().ToString()+TEXT(".zip"));
        TArray<uint8> Bytes;
        const bool Ok=FBase64::Decode(Obj->GetStringField(TEXT("content")),Bytes)&&Bytes.Num()>3&&Bytes[0]==80&&Bytes[1]==75&&FFileHelper::SaveArrayToFile(Bytes,*File);
        if(Browser.IsValid())Browser->ExecuteJavascript(FString::Printf(TEXT("window.portfolioSaved('%s')"),Ok?*FBase64::Encode(File):TEXT("")));
    }else if(Type==TEXT("cityangle")){
        CityYaw=N(TEXT("angle"));CityWidth=FMath::Clamp(N(TEXT("width")),650.,1750.);
    }else if(Type==TEXT("city")){
        TArray<TArray<double>> Boxes;
        const TArray<TSharedPtr<FJsonValue>>* Rows=nullptr;
        if(!Obj->TryGetArrayField(TEXT("boxes"),Rows)||Rows->Num()>9000)return;
        for(const auto& Row:*Rows){
            const TArray<TSharedPtr<FJsonValue>>* Values=nullptr;
            if(!Row->TryGetArray(Values)||Values->Num()!=7)continue;
            TArray<double> Box;
            for(auto& Val:*Values){double D=0;Val->TryGetNumber(D);Box.Add(FMath::IsFinite(D)?D:0.);}
            Boxes.Add(MoveTemp(Box));
        }
        InCity=Ready=true; Sailing=N(TEXT("sail"))>0;Quiet=N(TEXT("quiet"))>0;
        CityYaw=N(TEXT("angle"));CityWidth=FMath::Clamp(N(TEXT("width")),650.,1750.);
        CityMesh(Boxes);
    }else if(Type==TEXT("world")){
        InCity=false;
        Ready=true;
        Steps=FMath::Clamp(int32(N(TEXT("n"))),1,12);
        Map=int32(N(TEXT("i")));
        Quiet=Obj->GetBoolField(TEXT("quiet"));
        Gaps.Reset(); Gems.Reset();
        for(auto V:Obj->GetArrayField(TEXT("gaps")))Gaps.Add(int32(V->AsNumber()));
        for(auto V:Obj->GetArrayField(TEXT("gems")))Gems.Add(int32(V->AsNumber()));
        Start=Destination=Duration=Flight=0; Jump=Falling=false;
        VisibleMask=7; FXAge=ExitAge=5;
        BuildScene();
    }else if(Type==TEXT("move")){
        Start=N(TEXT("from")); Destination=N(TEXT("to")); Flight=0;
        Duration=FMath::Clamp(N(TEXT("time")),.01,4.);
        Jump=Obj->GetBoolField(TEXT("jump")); Falling=Obj->GetBoolField(TEXT("fall"));
    }else if(Type==TEXT("collect")){
        int32 I=int32(N(TEXT("index")));
        if(I>=0&&I<3&&Gems.IsValidIndex(I)){
            VisibleMask&=~(1<<I); FXAge=0; FXPoint=FVector(0,Tile(Gems[I]),80);
        }
    }else if(Type==TEXT("finish")){
        FXAge=ExitAge=0;FXPoint=FVector(0,445,85);
    }else if(Type==TEXT("orbit")){
        Spin=FMath::Clamp(N(TEXT("yaw")),-18.,18.);
    }else if(Type==TEXT("quit")){
        Flush();FPlatformMisc::RequestExit(false);
    }else if(Slot==TEXT("QuestTest")&&Type==TEXT("shot")){
        FString Name=FString::Printf(TEXT("Quest%d.png"),int32(N(TEXT("index"))));
        FScreenshotRequest::RequestScreenshot(Name,true,false);
        Flush();
    }
}


