#pragma once

#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "GameFramework/SaveGame.h"
#include "QuestMode.generated.h"

class SWebBrowser;
class UProceduralMeshComponent;
class ACameraActor;
class AQuestMode;

UCLASS()
class UQuestSave : public USaveGame
{
    GENERATED_BODY()
public:
    UPROPERTY(SaveGame) FString Progress;
};

// The editor has a single, narrow message channel into the game.
UCLASS()
class UQuestPort : public UObject
{
    GENERATED_BODY()
public:
    TWeakObjectPtr<AQuestMode> Mode;
    UFUNCTION() void Push(const FString& Data);
};

UCLASS()
class AQuestMode : public AGameModeBase
{
    GENERATED_BODY()
public:
    AQuestMode();
    virtual void StartPlay() override;
    virtual void Tick(float Delta) override;
    virtual void EndPlay(const EEndPlayReason::Type Reason) override;
    void Receive(const FString& Data);
private:
    UPROPERTY() TObjectPtr<UQuestPort> Port;
    UPROPERTY() TObjectPtr<UQuestSave> Profile;
    UPROPERTY() TObjectPtr<ACameraActor> Camera;
    UPROPERTY() TObjectPtr<AActor> Island;
    UPROPERTY() TArray<TObjectPtr<UMaterialInterface>> Palette;
    TSharedPtr<SWebBrowser> Browser;
    UProceduralMeshComponent *Land=nullptr,*Sky=nullptr,*Pilot=nullptr,*Gate=nullptr,*Particles=nullptr,*Shadow=nullptr;
    TArray<UProceduralMeshComponent*> Crystals;
    TArray<int32> Gems, Gaps;
    FVector4 Panel=FVector4(.31,.34,.54,.46);
    double Clock=0, Flight=0, Duration=0, Start=0, Destination=0, Spin=0, Angle=0;
    double FXAge=5, SaveAge=0, ExitAge=5, BootAge=0;
    FVector FXPoint=FVector::ZeroVector;
    bool Jump=false, Falling=false, Quiet=false, Dirty=false, Ready=false;
    int32 Map=0, Steps=4, VisibleMask=7;
    FString Slot;
    void Flush();
    void Boot();
    void BuildScene();
    bool InCity=false, Sailing=false;
    double CityYaw=0, CityWidth=1000;
    void CityMesh(const TArray<TArray<double>>& Blocks);
    void CityFrame();
    void Render(float Delta);
    UProceduralMeshComponent* Part();
    double Tile(double X) const { return -445.0 + 890.0 * X / Steps; }
};
