#include "QuestMode.h"
#include "Engine/GameViewportClient.h"
#include "Engine/World.h"
#include "Camera/CameraActor.h"
#include "Camera/CameraComponent.h"
#include "ProceduralMeshComponent.h"
#include "Materials/MaterialInterface.h"

namespace QuestArt
{
using V=FVector;
using C=uint32;
constexpr double Tau=6.28318530718;
constexpr C Ink=0x11142f, Mint=0x39ffd6, White=0xf3fbff;
FColor Shade(C Hex,double K=1)
{
    auto Channel=[K](int A){return uint8(FMath::Clamp(FMath::RoundToInt((A&255)*K),0,255));};
    return FLinearColor::FromSRGBColor(FColor(Channel(Hex>>16),Channel(Hex>>8),Channel(Hex))).ToFColor(false);
}
// Separate opaque and emissive geometry so small highlights can bloom.
struct Mesh
{
    TArray<V> Points;
    TArray<int32> Index;
    TArray<FColor> Colors;
    TArray<FVector2D> UV;
    void Face(V A,V B,V D,V E,C Tint,double K=1)
    {
        int32 N=Points.Num();
        Points.Append({A,B,D,E});
        Index.Append({N,N+1,N+2,N,N+2,N+3});
        for(int32 J=0;J<4;J++) Colors.Add(Shade(Tint,K));
        UV.Append({{0,0},{1,0},{1,1},{0,1}});
    }
    void Commit(UProceduralMeshComponent* Target,UMaterialInterface* Mat,int Section=0)
    {
        Target->CreateMeshSection(Section,Points,Index,{},UV,Colors,{},false);
        Target->SetMaterial(Section,Mat);
    }
    void Box(V P,V Size,C Tint,double Yaw=0,double Pitch=0)
    {
        FRotator R(Pitch,Yaw,0);
        V X=R.RotateVector({Size.X*.5,0,0}),Y=R.RotateVector({0,Size.Y*.5,0}),Z=R.RotateVector({0,0,Size.Z*.5});
        V A=P-X-Y,B=P-X+Y,D=P+X+Y,E=P+X-Y;
        Face(A+Z,B+Z,D+Z,E+Z,Tint,1.15);
        Face(A-Z,B-Z,D-Z,E-Z,Tint,.48);
        Face(A-Z,A+Z,B+Z,B-Z,Tint,.93);
        Face(B-Z,B+Z,D+Z,D-Z,Tint,.66);
        Face(D-Z,D+Z,E+Z,E-Z,Tint,.6);
        Face(E-Z,E+Z,A+Z,A-Z,Tint,.82);
    }
    void Gem(V P,double Radius,double Height,C Tint,int Sides=6,double Top=.18)
    {
        auto Ring=[=](double A,double R,double H){return P+V(cos(A)*R,sin(A)*R,H);};
        for(int J=0;J<Sides;J++){
            double A=Tau*J/Sides,B=Tau*(J+1)/Sides;
            V L=Ring(A,Radius,Height*Top),R=Ring(B,Radius,Height*Top);
            V U=Ring(A,Radius*.38,Height*.5),T=Ring(B,Radius*.38,Height*.5);
            Face(L,U,T,R,Tint,1.0+.34*sin(A+1));
            Face(P+V(0,0,-Height*.5),L,R,P+V(0,0,-Height*.5),Tint,.72+.28*cos(A*2));
            Face(U,P+V(0,0,Height*.5),T,U,Tint,1.6);
        }
    }
    void Ring(V P,double A,double B,double Depth,double Thickness,C Tint,int Pieces=36,double Phase=0,double Fill=1)
    {
        auto Point=[=](double U,double K,double X){return P+V(X,(A+K)*cos(U),(B+K)*sin(U));};
        for(int I=0;I<Pieces;I++){
            double S=Phase+Tau*I/Pieces,T=S+Fill*Tau/Pieces;
            auto L=Point(S,0,0),R=Point(T,0,0),M=Point(S,Thickness,0),N=Point(T,Thickness,0);
            V D(Depth,0,0);
            Face(L,M,N,R,Tint,.95+.16*sin(S));
            if(Depth>0){
                Face(M,M+D,N+D,N,Tint,.77);
                Face(L,L+D,R+D,R,Tint,.57);
                Face(L,L+D,M+D,M,Tint,.64);
                Face(R,R+D,N+D,N,Tint,.65);
                Face(L+D,R+D,N+D,M+D,Tint,.62);
            }
        }
    }
};
}

void AQuestMode::BuildScene()
{
    using namespace QuestArt;
    for(auto* PartMesh:{Land,Sky,Pilot,Gate,Particles,Shadow})PartMesh->SetVisibility(true);
    Pilot->SetWorldScale3D(V(1));
    Mesh Rock,Neon,Back,ShadeMesh;
    // Elevation is positive Z. The path follows the world Y axis.
    FRandomStream Rng(910+Map);
    const bool Night=(Map>=4&&Map<8)||Map>=15;
    const bool City=Map>=8&&Map<15;
    const C Grass=Night?0x20b1a2:0x89cf41;
    const double Spacing=890./Steps;
    const double Width=FMath::Min(210.,Spacing-6.);
    const int Biome=Night?3:City?4:2;
    Back.Face({0,-650,380},{0,650,380},{0,650,-380},{0,-650,-380},White);
    Back.Commit(Sky,Palette[Biome]);
    for(int K=0;K<=Steps;K++)
    {
        if(Gaps.Contains(K)) continue;
        const double Y=Tile(K);
        auto Place=[&](double X,double Dy,double Z){return V(X,Y+Dy,Z);};
        double H=Rng.FRandRange(70,110);
        Rock.Box(Place(0,0,-H*.5-16),{168,Width-5,H},City?0x353565:0x53446b);
        Rock.Box(Place(0,0,-15),{184,Width,20},City?0x625891:Night?0x14516a:0x357354);
        Rock.Box(Place(0,0,-5),{190,Width,10},City?0x736fa4:Grass);
        if(City){
            Neon.Box(Place(-96,0,-9),{3,Width-6,3},0x27dce7);
            for(int J=0;J<4;J++) Rock.Box(Place(-86,(J-1.5)*Width*.225,-45),{9,Width*.2,30},0x202042);
            Rock.Box(Place(-86,0,-80),{8,Width*.72,8},0x151938);
            Neon.Box(Place(-91,0,-80),{2,Width*.4,3},0xfe478f);
        }else{
            for(int J=0;J<5;J++){
                V P=Place(-66,(J-2)*Width*.19,-54);
                double Len=Rng.FRandRange(74,140);
                Rock.Box(P,{42,Width*.18,Len*.6},J%2?0x43375b:0x352f56);
                Rock.Gem(P-V(0,0,Len*.35),Width*.134,Len*.74,0x423968,5);
                int Vines=Rng.RandRange(1,7);
                for(int I=0;I<Vines;I++)
                    Rock.Box(P+V(-29,sin(I*1.6)*4,33-I*8),{4,11,10},Night?0x167474:0x397657);
            }
            for(int I=0;I<34;I++){
                double X=Rng.FRandRange(43,87)*(I%3?1:-1);
                double Dy=Rng.FRandRange(-Width*.44,Width*.44);
                double L=Rng.FRandRange(4,12);
                Rock.Box(Place(X,Dy,L*.44),{4,4,L},I%3?Grass:Night?0x41ebe8:0xbdda4f,Rng.FRandRange(0,75),I%2?12:-12);
                if(I%6==0)Rock.Box(Place(X,Dy,L+1),{6,6,5},I%4?0xffbc39:0xffaad8);
            }
        }
        // Stepping stones, tile markers and guiding lights.
        Rock.Box(Place(-3,0,1),{68,Width*.83,4},City?0x393d67:Night?0x336178:0xc3a573);
        Rock.Box(Place(-3,0,3),{63,Width*.8,2},City?0x565584:Night?0x50869d:0xe9d29d);
        if(K>0&&K<Steps){
            Rock.Box(Place(-90,0,-30),{14,32,25},0x292847);
            Neon.Box(Place(-98,0,-29),{2,10,4},Night?0x47e9cb:0xffca48);
        }
    }
    if(!City){
        for(int Side:{-1,1})for(int I=0;I<2;I++){
            V Base(70+I*55,Side*(517-I*24),-21);
            Rock.Box(Base+V(0,0,48),{18,18,104},0x694058);
            for(int J=0;J<3;J++){
                double Height=I?82:134;
                Rock.Gem(Base+V(0,0,(.44+J*.27)*Height),58-11*J,Height*.77,Night?0x225780:0x24655e,7,-.39);
            }
        }
    }
    // A layered stone portal with a metallic rim and a glowing inner gate.
    V Center(18,445,89);
    Rock.Ring(Center,61,85,33,17,0x625684,16,.2,.956);
    Rock.Ring(Center-V(2,0,0),65,89,2,3,0xc9985b,16,.2,.94);
    Neon.Ring(Center-V(5,0,0),56,80,5,5,0xb453ff);
    for(int J=0;J<10;J++){
        double A=Tau*J/10;
        Rock.Face(Center+V(20,0,0),Center+V(20,62*cos(A),86*sin(A)),Center+V(20,62*cos(A+Tau/10),86*sin(A+Tau/10)),Center+V(20,0,0),J%2?0x5323bf:0x6227be);
    }
    Rock.Box({15,445,6},{95,161,12},0x3a3559);
    Neon.Gem(Center+V(-10,0,94),13,34,0xff74ea);
    Rock.Commit(Land,Palette[0]);Neon.Commit(Land,Palette[1],1);
    for(auto* Crystal: Crystals){
        Mesh Body,Core;
        Body.Gem({},24,64,0x17d5fc,6);
        Core.Gem({0,0,11},25,9,0x51ffff,6,0);
        Core.Gem({0,0,32},6,7,0xbeffff,6);
        Body.Commit(Crystal,Palette[0]);Core.Commit(Crystal,Palette[1],1);
    }
    ShadeMesh.Ring({},16,22,0,10,0x41385c);
    ShadeMesh.Ring({},0,0,0,22,0x41385c);
    ShadeMesh.Commit(Shadow,Palette[0]);
}


void AQuestMode::Render(float Delta)
{
    using namespace QuestArt;
    Clock+=Quiet?0:Delta;
    if(InCity){CityFrame();return;}
    const double T=Clock;
    Flight+=Delta; FXAge+=Delta; ExitAge+=Delta;
    double P=Duration>0?FMath::Clamp(Flight/Duration,0.,1.):1.;
    if(Quiet)P=1.;
    double Y=Tile(Start+(Destination-Start)*P);
    double Height=Falling?-350*P*P:Jump?135*4*P*(1-P):0;
    double Stride=P<1&&!Jump&&!Falling?sin(P*Tau*1.5)*8:0;
    double Lift=FMath::Abs(Stride)*.42;
    double Bob=2*sin(2.6*T);
    const double Heading=Quiet?0:Spin+2.3*sin(T*.29);
    Angle=FMath::FInterpTo(Angle,Heading,Delta,6.);
    FRotator View(-13.5,Angle,0);
    V Forward=View.Vector(),Right=View.RotateVector(V::RightVector),Up=View.RotateVector(V::UpVector);
    double Width=1200./Panel.Z;
    FVector2D ScreenSize;
    GetWorld()->GetGameViewport()->GetViewportSize(ScreenSize);
    double ScreenH=Width*ScreenSize.Y/
        FMath::Max(1.,ScreenSize.X);
    double ViewH=ScreenH*Panel.W;
    V Aim=V(0,0,ViewH*.213);
    Camera->GetCameraComponent()->SetOrthoWidth(Width);
    Camera->SetActorLocationAndRotation(Aim-Forward*2800+Right*((.5-Panel.X)*Width)+Up*((Panel.Y-.5)*ScreenH),View);
    Sky->SetWorldLocationAndRotation(Aim+Forward*1200+Right*(Angle*1.4),View);
    Sky->SetWorldScale3D({1,1,FMath::Max(1.,ViewH/740.)});
    for(int I=0;I<3;I++){
        bool Visible=Gems.IsValidIndex(I)&&(VisibleMask&(1<<I));
        Crystals[I]->SetVisibility(Visible);
        if(Visible)Crystals[I]->SetWorldLocationAndRotation({-7,Tile(Gems[I]),73+sin(T*2.9+I)*7},FRotator(0,T*82+I*17,0));
    }
    double Size=FMath::Clamp(1.-ExitAge*3.,0.,1.);
    if(ExitAge>.6)Size=FMath::Clamp((ExitAge-.6)*3.,0.,1.);
    if(Quiet) Size=1;
    Shadow->SetVisibility(!Falling && Size>0.1);
    Shadow->SetWorldLocationAndRotation({-3,Y,6},FRotator(90,0,0));
    Shadow->SetWorldScale3D(V(1-FMath::Max(Height,0.)*.003));
    Pilot->SetWorldLocationAndRotation({0,Y,Height+6+Lift},FRotator(0,-23,0));
    Pilot->SetWorldScale3D(V(Size));
    Mesh Bot,LED;
    for(int S:{-1,1}){
        double Offset=S*(Stride+(Jump&&P<1?8:0));
        Bot.Box({0,S*11.+Offset,16},{14,13,25},Ink);
        Bot.Box({-4,S*11.+Offset,8},{23,17,13},0x33415c);
        Bot.Box({-7,S*11.+Offset,10},{20,18,8},0xcde0f1);
        Bot.Box({0,S*24.-Offset*.45,34+Bob-Offset},{16,13,24},0xd3deef);
        Bot.Box({-1,S*24.-Offset*.45,23+Bob-Offset},{16,12,10},Ink);
    }
    Bot.Box({12,0,35+Bob},{12,36,33},0x454975);
    Bot.Box({0,0,36+Bob},{29,38,33},White);
    Bot.Box({-15,0,37+Bob},{5,21,12},Ink);
    LED.Box({-18,0,37+Bob},{3,11,4},Mint);
    Bot.Box({0,0,53+Bob},{34,47,10},0x168d90);
    Bot.Box({10,-37,53+Bob},{11,42,7},0x2aeab6,11);
    Bot.Box({14,-61,52+Bob+sin(T*7)*3},{10,18,7},0x2aeab6,9);
    // Chamfered helmet, tinted visor, ears, antenna and blinking eyes.
    Bot.Box({0,0,78+Bob},{47,66,40},0xdce9ff);
    Bot.Box({0,0,78+Bob},{42,57,50},White);
    Bot.Box({-23,0,77+Bob},{10,55,32},0x426482);
    Bot.Box({-26,0,77+Bob},{8,49,34},Ink);
    Bot.Box({-26,0,77+Bob},{8,55,25},Ink);
    for(int S:{-1,1}){
        Bot.Box({1,34.*S,76+Bob},{20,8,22},0x405575);
        LED.Box({0,38.*S,76+Bob},{9,3,14},0x17c5c7);
        LED.Box({-31,S*11.,79+Bob},{3,6,fmod(T+1.,4.)<.12?2.:14.},0x3cfff4);
    }
    Bot.Box({0,0,107+Bob},{4,4,14},Ink);
    LED.Gem({0,0,116+Bob},7,14,Mint);
    Bot.Commit(Pilot,Palette[0]); LED.Commit(Pilot,Palette[1],1);
    Mesh Rings,Air;
    for(int J=0;J<5;J++){
        double R=8+J*10+3*sin(T*3+J);
        Rings.Ring({10.-J*2,445,89},R,R*1.4,1,J%2?2.2:3.2,J%2?0x933bff:0xe860eb,9,T*(.45+J*.07),.7);
    }
    for(int I=0;I<28;I++){
        double A=I*2.399+T*.48,R=72+15*sin(T+I);
        Rings.Gem({-4,445+cos(A)*R,90+sin(A)*R},2.5,6,0xffabff,4);
    }
    Rings.Commit(Gate,Palette[1]);
    for(int J=0;J<64;J++){
        double A=sin(J*3.4+T);
        Air.Gem({-80.+J*3.,-594.+(J*197%1190)+17*cos(T*.65+J),24.+(J*331%345)+14*A},1.6+A,3+A*2,J%2?0xffd184:Mint,4);
    }
    if(FXAge<.7&&!Quiet){
        for(int J=0;J<34;J++){
            V Dir(110*sin(J*2),cos(J*2.4)*(100+J*5),sin(J*2.4)*185+155);
            Air.Gem(FXPoint+Dir*FXAge-V(0,0,315*FXAge*FXAge),5-6*FXAge,10-12*FXAge,J%3?Mint:0xffba50,4);
        }
    }
    Air.Commit(Particles,Palette[1]);
}



void AQuestMode::CityMesh(const TArray<TArray<double>>& Blocks)
{
    using namespace QuestArt;
    for(auto* PartMesh:{Sky,Gate,Particles,Shadow})PartMesh->SetVisibility(false);
    for(auto* Crystal:Crystals)Crystal->SetVisibility(false);
    Land->ClearAllMeshSections();Pilot->ClearAllMeshSections();
    Mesh Town,Boat;
    Town.Box({0,0,-18},{4600,4600,32},0x104974);
    for(const auto& B:Blocks)Town.Box({-B[1],B[0],B[2]},{B[4],B[3],B[5]},uint32(FMath::Clamp(B[6],0.,16777215.)));
    Town.Commit(Land,Palette[0]);
    Boat.Box({0,0,5},{24,59,10},0xff6a50);
    Boat.Box({0,0,11},{21,48,5},0xffdaaa);
    Boat.Box({0,2,18},{17,35,10},Ink);
    Boat.Box({0,2,24},{21,39,3},White);
    for(int I=-1;I<=1;I++)Boat.Box({0,2.+11*I,18},{19,7,6},Mint);
    Boat.Commit(Pilot,Palette[0]);Pilot->SetVisibility(Sailing);
    Pilot->SetWorldScale3D(V(1));
}
void AQuestMode::CityFrame()
{
    using namespace QuestArt;
    FRotator View(-38,-CityYaw,0);
    const double Width=CityWidth/Panel.Z;
    FVector2D Screen;GetWorld()->GetGameViewport()->GetViewportSize(Screen);
    const double H=Width*Screen.Y/FMath::Max(1.,Screen.X);
    const V Aim(0,0,30);
    Camera->GetCameraComponent()->SetOrthoWidth(Width);
    Camera->SetActorLocationAndRotation(Aim-View.Vector()*2800+View.RotateVector(V(0,(.5-Panel.X)*Width,(Panel.Y-.5)*H)),View);
    Pilot->SetWorldLocationAndRotation({-282.,300.*sin(Clock*.29),1.+sin(Clock*2)},FRotator(0,0,0));
}
