import {registerRoot, Composition} from "remotion";
import { MangaVideo, DURATION_FRAMES as MANGA_FRAMES, FPS as MANGA_FPS } from "./manga-video-pdf";
import { TutorialVideo, DURATION_FRAMES as TUTORIAL_FRAMES, FPS as TUTORIAL_FPS } from "./inference-video";
import { V4LibraryDemo } from "./v4-library-demo";
import { MCv2Demo } from "./mcv2-demo";
import { MCv3Demo, DURATION as MCV3_DURATION, FPS as MCV3_FPS } from "./mcv3-demo";
import { ExplainerBlueprint, DURATION as EXPLAINER_DURATION, FPS as EXPLAINER_FPS } from "./explainer-blueprint";
import { BRollBlueprint, DURATION as BROLL_DURATION, FPS as BROLL_FPS } from "./broll-blueprint";
import { Rocket1kmBlueprint, DURATION as ROCKET_DURATION, FPS as ROCKET_FPS } from "./rocket-1km-blueprint";
import { InternetBlueprint, DURATION as INTERNET_DURATION, FPS as INTERNET_FPS } from "./internet-blueprint";
import { MobileCallBlueprint, DURATION as MOBILECALL_DURATION, FPS as MOBILECALL_FPS } from "./mobile-call-blueprint";
import { PocketBlueprint, DURATION as POCKET_DURATION, FPS as POCKET_FPS } from "./pocket-blueprint";
import { PocketV2Blueprint, DURATION as POCKETV2_DURATION, FPS as POCKETV2_FPS } from "./pocket-v2-blueprint";
import { SpacexBlueprint, DURATION as SPACEX_DURATION, FPS as SPACEX_FPS } from "./spacex-blueprint";
import { StrixBlueprint, DURATION as STRIX_DURATION, FPS as STRIX_FPS } from "./strix-blueprint";
import { MetaAiStoryBlueprint, DURATION as META_AI_STORY_DURATION, FPS as META_AI_STORY_FPS } from "./meta-ai-story-blueprint";
import { AgentReachBlueprint, DURATION as AGENT_REACH_DURATION, FPS as AGENT_REACH_FPS } from "./agent-reach-blueprint";
import { Fable5BanBlueprint, DURATION as FABLE5_BAN_DURATION, FPS as FABLE5_BAN_FPS } from "./fable5-ban-blueprint";
import { MeeshoStoryBlueprint, DURATION as MEESHO_STORY_DURATION, FPS as MEESHO_STORY_FPS } from "./meesho-story-blueprint";
import { HassabisStoryBlueprint, DURATION as HASSABIS_STORY_DURATION, FPS as HASSABIS_STORY_FPS } from "./hassabis-story-blueprint";
import { KimiK3Blueprint, DURATION as KIMI_K3_DURATION, FPS as KIMI_K3_FPS } from "./kimi-k3-blueprint";
import { ClipSpacexMoondriver, DURATION as CLIP_SPACEX_DURATION } from "./clip-spacex-moondriver";
import { ClipSpacexStarship, DURATION as CLIP_STARSHIP_DURATION } from "./clip-spacex-starship";
import { ClipSpacexMarketshare, DURATION as CLIP_MARKETSHARE_DURATION } from "./clip-spacex-marketshare";
import { ClipSpacexKardashev, DURATION as CLIP_KARDASHEV_DURATION } from "./clip-spacex-kardashev";
import { ClipKunalDeltaFour, DURATION as CLIP_KUNAL_DELTA_DURATION } from "./clip-kunal-delta-four";
import { ClipKunalHourlySalary, DURATION as CLIP_KUNAL_HOURLY_DURATION } from "./clip-kunal-hourly-salary";
import { ClipKunalWealthEnergy, DURATION as CLIP_KUNAL_WEALTH_DURATION } from "./clip-kunal-wealth-energy";
import { ClipKunalPredatorLesson, DURATION as CLIP_KUNAL_PREDATOR_DURATION } from "./clip-kunal-predator-lesson";
import { ClipKunalSecondOrderQuestion, DURATION as CLIP_KUNAL_SOT_DURATION } from "./clip-kunal-second-order-question";
import { ClipKunalbbLaborGap, DURATION as CLIP_KUNALBB_LABOR_DURATION } from "./clip-kunalbb-labor-gap";
import { ClipKunalbbCapitalismQuiz, DURATION as CLIP_KUNALBB_CAPSOC_DURATION } from "./clip-kunalbb-capitalism-quiz";
import { ClipKunalbbGucciMargin, DURATION as CLIP_KUNALBB_GUCCI_DURATION } from "./clip-kunalbb-gucci-margin";
import { ClipKunalbbHourlyWage, DURATION as CLIP_KUNALBB_HOURLY_DURATION } from "./clip-kunalbb-hourly-wage";
import { ClipKunalbbIkigai, DURATION as CLIP_KUNALBB_IKIGAI_DURATION } from "./clip-kunalbb-ikigai";
import { ClipAnthropicJspace, DURATION as CLIP_ANTHROPIC_JSPACE_DURATION } from "./clip-anthropic-jspace";
import { ClipMosseriAlgorithmSecret, DURATION as CLIP_MOSSERI_ALGO_DURATION } from "./clip-mosseri-algorithm-secret";
import { ClipMosseriChronologicalFeed, DURATION as CLIP_MOSSERI_FEED_DURATION } from "./clip-mosseri-chronological-feed";
import { ClipMosseriEngineerCost, DURATION as CLIP_MOSSERI_ENGCOST_DURATION } from "./clip-mosseri-engineer-cost";
import { ClipMosseriOneInThree, DURATION as CLIP_MOSSERI_1IN3_DURATION } from "./clip-mosseri-one-in-three";
import { ClipMosseriTeamSize, DURATION as CLIP_MOSSERI_TEAM_DURATION } from "./clip-mosseri-team-size";
import { ClipOlahSuperposition, DURATION as CLIP_OLAH_SUPERPOSITION_DURATION } from "./clip-olah-superposition";
import { ClipOlahLargerNetwork, DURATION as CLIP_OLAH_LARGERNET_DURATION } from "./clip-olah-larger-network";
import { ClipOlahBullshit, DURATION as CLIP_OLAH_BULLSHIT_DURATION } from "./clip-olah-bullshit";
import { ClipOlahInductionBump, DURATION as CLIP_OLAH_INDUCTION_DURATION } from "./clip-olah-induction-bump";
import { ClipOlahNeuroscienceEdge, DURATION as CLIP_OLAH_NEURO_DURATION } from "./clip-olah-neuroscience-edge";
import { ClipOlahlexGrowVsProgram, DURATION as CLIP_OLAHLEX_GROW_DURATION } from "./clip-olahlex-grow-vs-program";
import { ClipOlahlexTrumpNeuron, DURATION as CLIP_OLAHLEX_TRUMP_DURATION } from "./clip-olahlex-trump-neuron";
import { ClipOlahlexWord2vecQuiz, DURATION as CLIP_OLAHLEX_W2V_DURATION } from "./clip-olahlex-word2vec-quiz";
import { ClipOlahlexSuperposition, DURATION as CLIP_OLAHLEX_SUPERPOS_DURATION } from "./clip-olahlex-superposition";
import { ClipOlahlexCaloricTheory, DURATION as CLIP_OLAHLEX_CALORIC_DURATION } from "./clip-olahlex-caloric-theory";
import { ClipOlahlexHintonJoke, DURATION as CLIP_OLAHLEX_HINTON_DURATION } from "./clip-olahlex-hinton-joke";
import { ClipSpotifyIdePrediction, DURATION as CLIP_SPOTIFY_IDE_DURATION } from "./clip-spotify-ide-prediction";
import { ClipSpotifyJudgeTrick, DURATION as CLIP_SPOTIFY_JUDGE_DURATION } from "./clip-spotify-judge-trick";
import { ClipSpotifyMonorepoScale, DURATION as CLIP_SPOTIFY_MONOREPO_DURATION } from "./clip-spotify-monorepo-scale";
import { ClipSpotifyAiAuthored, DURATION as CLIP_SPOTIFY_AI_AUTHORED_DURATION } from "./clip-spotify-ai-authored";
import { ClipSpotifyLovedPart, DURATION as CLIP_SPOTIFY_LOVED_DURATION } from "./clip-spotify-loved-part";
import { ClipDarioExponential, DURATION as CLIP_DARIO_EXPONENTIAL_DURATION } from "./clip-dario-exponential";
import { ClipDarioMythos, DURATION as CLIP_DARIO_MYTHOS_DURATION } from "./clip-dario-mythos";
import { ClipDarioJobs, DURATION as CLIP_DARIO_JOBS_DURATION } from "./clip-dario-jobs";
import { ClipDarioCollapseRisk, DURATION as CLIP_DARIO_COLLAPSE_DURATION } from "./clip-dario-collapse-risk";
import { ClipDarioComputeMath, DURATION as CLIP_DARIO_COMPUTE_DURATION } from "./clip-dario-compute-math";
import { ClipStanfordTrolls, DURATION as CLIP_STANFORD_TROLLS_DURATION } from "./clip-stanford-trolls";
import { ClipStanfordChatgpt, DURATION as CLIP_STANFORD_CHATGPT_DURATION } from "./clip-stanford-chatgpt";
import { ClipStanfordElectricity, DURATION as CLIP_STANFORD_ELECTRICITY_DURATION } from "./clip-stanford-electricity";
import { ClipStanfordMath, DURATION as CLIP_STANFORD_MATH_DURATION } from "./clip-stanford-math";
import { ClipStanfordPower, DURATION as CLIP_STANFORD_POWER_DURATION } from "./clip-stanford-power";
import { ClipPerplexityAnthropicPrediction, DURATION as CLIP_PERPLEXITY_ANTHROPIC_DURATION } from "./clip-perplexity-anthropic-prediction";
import { ClipPerplexityAmazonMistake, DURATION as CLIP_PERPLEXITY_AMAZON_DURATION } from "./clip-perplexity-amazon-mistake";
import { ClipPerplexityMicronMeta, DURATION as CLIP_PERPLEXITY_MICRON_DURATION } from "./clip-perplexity-micron-meta";
import { ClipPerplexityExportControls, DURATION as CLIP_PERPLEXITY_EXPORT_DURATION } from "./clip-perplexity-export-controls";
import { ClipPerplexityHeadcountRatio, DURATION as CLIP_PERPLEXITY_HEADCOUNT_DURATION } from "./clip-perplexity-headcount-ratio";
import { ClipPerplexityAgentTraffic, DURATION as CLIP_PERPLEXITY_AGENTTRAFFIC_DURATION } from "./clip-perplexity-agent-traffic";
import { ClipPerplexityHookTestA, DURATION as CLIP_PERPLEXITY_HOOKTEST_A_DURATION } from "./clip-perplexity-hook-test-a";
import { ClipPerplexityHookTestB, DURATION as CLIP_PERPLEXITY_HOOKTEST_B_DURATION } from "./clip-perplexity-hook-test-b";
import { ClipPerplexityHookTestC, DURATION as CLIP_PERPLEXITY_HOOKTEST_C_DURATION } from "./clip-perplexity-hook-test-c";
import { ClipGrowwFailedStartups, DURATION as CLIP_GROWW_FAILED_DURATION } from "./clip-groww-failed-startups";
import { ClipGrowwHundredToSixHundred, DURATION as CLIP_GROWW_100TO600_DURATION } from "./clip-groww-100-to-600";
import { ClipGrowwZeroRevenue, DURATION as CLIP_GROWW_ZEROREV_DURATION } from "./clip-groww-zero-revenue";
import { ClipGrowwOrganicGrowth, DURATION as CLIP_GROWW_ORGANIC_DURATION } from "./clip-groww-organic-growth";
import { ClipGrowwLoveOrHate, DURATION as CLIP_GROWW_LOVEHATE_DURATION } from "./clip-groww-love-or-hate";
import { ClipGrowwAiTeamsize, DURATION as CLIP_GROWW_AITEAM_DURATION } from "./clip-groww-ai-teamsize";
import { ClipMeeshoNumberOne, DURATION as CLIP_MEESHO_NUMBERONE_DURATION } from "./clip-meesho-number-one";
import { ClipMeesho10mWhatsapp, DURATION as CLIP_MEESHO_10MWA_DURATION } from "./clip-meesho-10m-whatsapp";
import { ClipMeeshoZeroMarketing, DURATION as CLIP_MEESHO_ZEROMKT_DURATION } from "./clip-meesho-zero-marketing";
import { ClipMeeshoNeverSpoke, DURATION as CLIP_MEESHO_NEVERSPOKE_DURATION } from "./clip-meesho-never-spoke";
import { ClipMeeshoKilledBusiness, DURATION as CLIP_MEESHO_KILLED_DURATION } from "./clip-meesho-killed-business";
import { ClipMeesho10mTo100m, DURATION as CLIP_MEESHO_10M100M_DURATION } from "./clip-meesho-10m-to-100m";
import { clipLaneOutroDurationInFrames } from "./components/clip-lane-outro";
import { ClipEmergentFlatline, DURATION as CLIP_EMERGENT_FLATLINE_DURATION } from "./clip-emergent-flatline";
import { ClipAllinAnthropic3T, DURATION as CLIP_ALLIN_ANTHROPIC_3T_DURATION } from "./clip-allin-anthropic-3t";
import { ClipAllinNeverSeenThis, DURATION as CLIP_ALLIN_NEVER_SEEN_THIS_DURATION } from "./clip-allin-never-seen-this";
import { ClipAllinZuckFlubbed, DURATION as CLIP_ALLIN_ZUCK_FLUBBED_DURATION } from "./clip-allin-zuck-flubbed";
import { ClipAllinChinaRestrict, DURATION as CLIP_ALLIN_CHINA_RESTRICT_DURATION } from "./clip-allin-china-restrict";
import { ClipAllinTrumpAccounts, DURATION as CLIP_ALLIN_TRUMP_ACCOUNTS_DURATION } from "./clip-allin-trump-accounts";
import { ClipAllinEquityForKids, DURATION as CLIP_ALLIN_EQUITY_FOR_KIDS_DURATION } from "./clip-allin-equity-for-kids";
import { ClipHhillFalcon1Orbit, DURATION as CLIP_HHILL_FALCON1_DURATION } from "./clip-hhill-falcon1-orbit";
import { ClipHhillReusableRocket, DURATION as CLIP_HHILL_REUSABLE_DURATION } from "./clip-hhill-reusable-rocket";
import { ClipHhillMultiplanetaryLife, DURATION as CLIP_HHILL_MULTIPLANETARY_DURATION } from "./clip-hhill-multiplanetary-life";
import { ClipLennySplitInTwo, DURATION as CLIP_LENNY_SPLIT_DURATION } from "./clip-lenny-split-in-two";
import { ClipLennyBurnoutSurge, DURATION as CLIP_LENNY_BURNOUT_DURATION } from "./clip-lenny-burnout-surge";
import { ClipLennyNobodyRecommends, DURATION as CLIP_LENNY_NPS_DURATION } from "./clip-lenny-nobody-recommends";
import { ClipLennyBrainRot, DURATION as CLIP_LENNY_BRAINROT_DURATION } from "./clip-lenny-brain-rot";
import { ClipLennyRealFear, DURATION as CLIP_LENNY_FEAR_DURATION } from "./clip-lenny-real-fear";
import { ClipLennyFoundersHappiest, DURATION as CLIP_LENNY_FOUNDERS_DURATION } from "./clip-lenny-founders-happiest";
import { ClipKarpathyNoCode, DURATION as CLIP_KARPATHY_NOCODE } from "./clip-karpathy-no-code";
import { ClipKarpathyWhisperTeams, DURATION as CLIP_KARPATHY_WHISPER } from "./clip-karpathy-whisper-teams";
import { ClipKarpathyDobby, DURATION as CLIP_KARPATHY_DOBBY } from "./clip-karpathy-dobby";
import { ClipKarpathyOutOfJob, DURATION as CLIP_KARPATHY_OUTOFJOB } from "./clip-karpathy-out-of-job";
import { ClipKarpathyJevons, DURATION as CLIP_KARPATHY_JEVONS } from "./clip-karpathy-jevons";
import { ClipKarpathyAtoms, DURATION as CLIP_KARPATHY_ATOMS } from "./clip-karpathy-atoms";
import { ClipArmstrongBitcoinOrigin, DURATION as CLIP_ARMSTRONG_BITCOIN } from "./clip-armstrong-bitcoin-origin";
import { ClipArmstrongIndiaTax, DURATION as CLIP_ARMSTRONG_INDIATAX } from "./clip-armstrong-india-tax";
import { ClipArmstrongHedonicTreadmill, DURATION as CLIP_ARMSTRONG_TREADMILL } from "./clip-armstrong-hedonic-treadmill";
import { ClipArmstrongGuillotineParable, DURATION as CLIP_ARMSTRONG_GUILLOTINE } from "./clip-armstrong-guillotine-parable";
import { ClipArmstrongShortAi, DURATION as CLIP_ARMSTRONG_SHORTAI } from "./clip-armstrong-short-ai";
import { ClipArmstrongSleepDrug, DURATION as CLIP_ARMSTRONG_SLEEPDRUG } from "./clip-armstrong-sleep-drug";
import { ClipArmstrongDollarStockPick, DURATION as CLIP_ARMSTRONG_STOCKPICK } from "./clip-armstrong-dollar-stock-pick";
import { ClipPichai5Years, DURATION as CLIP_PICHAI_5YEARS } from "./clip-pichai-5-years";
import { ClipPichaiBacklash, DURATION as CLIP_PICHAI_BACKLASH } from "./clip-pichai-backlash";
import { ClipPichaiGraduates, DURATION as CLIP_PICHAI_GRADUATES } from "./clip-pichai-graduates";
import { ClipPichaiRadiologist, DURATION as CLIP_PICHAI_RADIOLOGIST } from "./clip-pichai-radiologist";
import { ClipPichaiTpuRivals, DURATION as CLIP_PICHAI_TPU } from "./clip-pichai-tpu-rivals";
import { ClipPichaiAgiPilled, DURATION as CLIP_PICHAI_AGI } from "./clip-pichai-agi-pilled";
import { FamilyAiBlueprint, DURATION as FAMILY_AI_DURATION, FPS as FAMILY_AI_FPS } from "./family-ai-blueprint";
import { MuseBacklashBlueprint, DURATION as MUSE_BACKLASH_DURATION, FPS as MUSE_BACKLASH_FPS } from "./muse-backlash-blueprint";
import { AppleSuesBlueprint, DURATION as APPLE_SUES_DURATION, FPS as APPLE_SUES_FPS } from "./apple-sues-blueprint";
import { CopilotCoupleBlueprint, DURATION as COPILOT_COUPLE_DURATION, FPS as COPILOT_COUPLE_FPS } from "./copilot-couple-blueprint";
import { MuskAnthropicBlueprint, DURATION as MUSK_ANTHROPIC_DURATION, FPS as MUSK_ANTHROPIC_FPS } from "./musk-anthropic-blueprint";
import { ClipEmergent9monthsHundredM, DURATION as CLIP_EMERGENT_9MO_DURATION } from "./clip-emergent-9months-100m";
import { ClipEmergent87Companies, DURATION as CLIP_EMERGENT_87CO_DURATION } from "./clip-emergent-87-companies";
import { ClipEmergentPlaneDelivery, DURATION as CLIP_EMERGENT_PLANE_DURATION } from "./clip-emergent-plane-delivery";
import { ClipEmergentVcRejection, DURATION as CLIP_EMERGENT_VC_DURATION } from "./clip-emergent-vc-rejection";
import { ClipEmergentRewrote3x, DURATION as CLIP_EMERGENT_REWROTE_DURATION } from "./clip-emergent-rewrote-3x";
import { ClipIitEdtechRejection, DURATION as CLIP_IIT_EDTECH_DURATION } from "./clip-iit-edtech-rejection";
import { ClipIitDeflectionRates, DURATION as CLIP_IIT_DEFLECTION_DURATION } from "./clip-iit-deflection-rates";
import { ClipIitDoordash8people, DURATION as CLIP_IIT_DOORDASH_DURATION } from "./clip-iit-doordash-8people";
import { ClipIitKaggleBanned, DURATION as CLIP_IIT_KAGGLE_DURATION } from "./clip-iit-kaggle-banned";
import { ClipIitBurningBoats, DURATION as CLIP_IIT_BOATS_DURATION } from "./clip-iit-burning-boats";
import { ClipIit7xEngineers, DURATION as CLIP_IIT_7X_DURATION } from "./clip-iit-7x-engineers";
import { ClipZeptoFirstPrinciples, DURATION as CLIP_ZEPTO_FIRSTPRIN_DURATION } from "./clip-zepto-first-principles";
import { ClipZeptoStanfordDropout, DURATION as CLIP_ZEPTO_STANFORD_DURATION } from "./clip-zepto-stanford-dropout";
import { ClipZeptoApartmentStore, DURATION as CLIP_ZEPTO_APARTMENT_DURATION } from "./clip-zepto-apartment-store";
import { ClipZepto10xVolume, DURATION as CLIP_ZEPTO_10X_DURATION } from "./clip-zepto-10x-volume";
import { ClipZeptoLargestFvSeller, DURATION as CLIP_ZEPTO_FVSELLER_DURATION } from "./clip-zepto-largest-fv-seller";
import { ClipZeptoHiddenAdBiz, DURATION as CLIP_ZEPTO_ADBIZ_DURATION } from "./clip-zepto-hidden-ad-biz";
import { ClipHarshilTrustTouchpoint, DURATION as CLIP_HARSHIL_TRUST_DURATION } from "./clip-harshil-trust-touchpoint";
import { ClipHarshilCashVsDigital, DURATION as CLIP_HARSHIL_CASH_DURATION } from "./clip-harshil-cash-vs-digital";
import { ClipHarshilYearToTransact, DURATION as CLIP_HARSHIL_YEAR_DURATION } from "./clip-harshil-year-to-transact";
import { ClipHarshilBankPulledPlug, DURATION as CLIP_HARSHIL_BANK_DURATION } from "./clip-harshil-bank-pulled-plug";
import { ClipHarshilFdProfitable, DURATION as CLIP_HARSHIL_FD_DURATION } from "./clip-harshil-fd-profitable";
import { ClipHarshil60bTo180b, DURATION as CLIP_HARSHIL_60B_DURATION } from "./clip-harshil-60b-to-180b";
import { ClipNavalPanelGstack, DURATION as CLIP_NAVAL_GSTACK_DURATION } from "./clip-naval-panel-gstack";
import { ClipNavalPanelAiCost, DURATION as CLIP_NAVAL_AICOST_DURATION } from "./clip-naval-panel-ai-cost";
import { ClipNavalPanelBreadline, DURATION as CLIP_NAVAL_BREADLINE_DURATION } from "./clip-naval-panel-breadline";
import { ClipNavalPanelCovid, DURATION as CLIP_NAVAL_COVID_DURATION } from "./clip-naval-panel-covid";
import { ClipNavalPanelFortune500, DURATION as CLIP_NAVAL_FORTUNE500_DURATION } from "./clip-naval-panel-fortune500";
import { ClipNavalPanelLsdMode, DURATION as CLIP_NAVAL_LSD_DURATION } from "./clip-naval-panel-lsd-mode";
import { PageAgentBlueprint, DURATION as PAGE_AGENT_DURATION, FPS as PAGE_AGENT_FPS } from "./page-agent-blueprint";
import { GalleryBrandAsset1 } from "./brand-gallery";
import { ClipLaneOutro, CLIP_LANE_OUTRO_DURATION_SECONDS } from "./components/clip-lane-outro";
import * as Gallery from "./component-gallery";
import galleryManifest from "../scripts/gallery-manifest.json";

// Every entry in the manifest maps to a named export in component-gallery.tsx.
// Add a new gallery demo by: (1) writing the demo component there, (2) adding
// one line to scripts/gallery-manifest.json. Nothing here needs editing —
// this is what makes `scripts/sync-gallery.mjs` able to render the whole set
// without anyone hand-updating this file.
const GALLERY_ITEMS = (galleryManifest as { id: string; component: string; width: number; height: number; duration: number }[]).map(
  (entry) => ({ ...entry, Component: (Gallery as Record<string, React.FC>)[entry.component] }),
);

const V4_DEMO_FPS = 30;
const V4_DEMO_DURATION = 11 * 150; // 11 slides × 5 seconds each

registerRoot(() => (
  <>
    <Composition
      id="MangaVideoPDF"
      component={MangaVideo}
      durationInFrames={MANGA_FRAMES}
      fps={MANGA_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="InferenceTutorial"
      component={TutorialVideo}
      durationInFrames={TUTORIAL_FRAMES}
      fps={TUTORIAL_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="V4LibraryDemo"
      component={V4LibraryDemo}
      durationInFrames={V4_DEMO_DURATION}
      fps={V4_DEMO_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="MCv2Demo"
      component={MCv2Demo}
      durationInFrames={1545}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="MCv3Demo"
      component={MCv3Demo}
      durationInFrames={MCV3_DURATION}
      fps={MCV3_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="ExplainerBlueprint"
      component={ExplainerBlueprint}
      durationInFrames={EXPLAINER_DURATION}
      fps={EXPLAINER_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="BRollBlueprint"
      component={BRollBlueprint}
      durationInFrames={BROLL_DURATION}
      fps={BROLL_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="Rocket1kmBlueprint"
      component={Rocket1kmBlueprint}
      durationInFrames={ROCKET_DURATION}
      fps={ROCKET_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="InternetBlueprint"
      component={InternetBlueprint}
      durationInFrames={INTERNET_DURATION}
      fps={INTERNET_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="MobileCallBlueprint"
      component={MobileCallBlueprint}
      durationInFrames={MOBILECALL_DURATION}
      fps={MOBILECALL_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="PocketBlueprint"
      component={PocketBlueprint}
      durationInFrames={POCKET_DURATION}
      fps={POCKET_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="PocketV2Blueprint"
      component={PocketV2Blueprint}
      durationInFrames={POCKETV2_DURATION}
      fps={POCKETV2_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="SpacexBlueprint"
      component={SpacexBlueprint}
      durationInFrames={SPACEX_DURATION}
      fps={SPACEX_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="StrixBlueprint"
      component={StrixBlueprint}
      durationInFrames={STRIX_DURATION}
      fps={STRIX_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="MetaAiStoryBlueprint"
      component={MetaAiStoryBlueprint}
      durationInFrames={META_AI_STORY_DURATION}
      fps={META_AI_STORY_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="AgentReachBlueprint"
      component={AgentReachBlueprint}
      durationInFrames={AGENT_REACH_DURATION}
      fps={AGENT_REACH_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="PageAgentBlueprint"
      component={PageAgentBlueprint}
      durationInFrames={PAGE_AGENT_DURATION}
      fps={PAGE_AGENT_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="Fable5BanBlueprint"
      component={Fable5BanBlueprint}
      durationInFrames={FABLE5_BAN_DURATION}
      fps={FABLE5_BAN_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="MeeshoStoryBlueprint"
      component={MeeshoStoryBlueprint}
      durationInFrames={MEESHO_STORY_DURATION}
      fps={MEESHO_STORY_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="KimiK3Blueprint"
      component={KimiK3Blueprint}
      durationInFrames={KIMI_K3_DURATION}
      fps={KIMI_K3_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="HassabisStoryBlueprint"
      component={HassabisStoryBlueprint}
      durationInFrames={HASSABIS_STORY_DURATION}
      fps={HASSABIS_STORY_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipSpacexMoondriver"
      component={ClipSpacexMoondriver}
      durationInFrames={CLIP_SPACEX_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipSpacexStarship"
      component={ClipSpacexStarship}
      durationInFrames={CLIP_STARSHIP_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipSpacexMarketshare"
      component={ClipSpacexMarketshare}
      durationInFrames={CLIP_MARKETSHARE_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipSpacexKardashev"
      component={ClipSpacexKardashev}
      durationInFrames={CLIP_KARDASHEV_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKunalDeltaFour"
      component={ClipKunalDeltaFour}
      durationInFrames={CLIP_KUNAL_DELTA_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKunalHourlySalary"
      component={ClipKunalHourlySalary}
      durationInFrames={CLIP_KUNAL_HOURLY_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKunalWealthEnergy"
      component={ClipKunalWealthEnergy}
      durationInFrames={CLIP_KUNAL_WEALTH_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKunalPredatorLesson"
      component={ClipKunalPredatorLesson}
      durationInFrames={CLIP_KUNAL_PREDATOR_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKunalSecondOrderQuestion"
      component={ClipKunalSecondOrderQuestion}
      durationInFrames={CLIP_KUNAL_SOT_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKunalbbLaborGap"
      component={ClipKunalbbLaborGap}
      durationInFrames={CLIP_KUNALBB_LABOR_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKunalbbCapitalismQuiz"
      component={ClipKunalbbCapitalismQuiz}
      durationInFrames={CLIP_KUNALBB_CAPSOC_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKunalbbGucciMargin"
      component={ClipKunalbbGucciMargin}
      durationInFrames={CLIP_KUNALBB_GUCCI_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKunalbbHourlyWage"
      component={ClipKunalbbHourlyWage}
      durationInFrames={CLIP_KUNALBB_HOURLY_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKunalbbIkigai"
      component={ClipKunalbbIkigai}
      durationInFrames={CLIP_KUNALBB_IKIGAI_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAnthropicJspace"
      component={ClipAnthropicJspace}
      durationInFrames={CLIP_ANTHROPIC_JSPACE_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMosseriAlgorithmSecret"
      component={ClipMosseriAlgorithmSecret}
      durationInFrames={CLIP_MOSSERI_ALGO_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMosseriChronologicalFeed"
      component={ClipMosseriChronologicalFeed}
      durationInFrames={CLIP_MOSSERI_FEED_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMosseriEngineerCost"
      component={ClipMosseriEngineerCost}
      durationInFrames={CLIP_MOSSERI_ENGCOST_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMosseriOneInThree"
      component={ClipMosseriOneInThree}
      durationInFrames={CLIP_MOSSERI_1IN3_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMosseriTeamSize"
      component={ClipMosseriTeamSize}
      durationInFrames={CLIP_MOSSERI_TEAM_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipOlahSuperposition"
      component={ClipOlahSuperposition}
      durationInFrames={CLIP_OLAH_SUPERPOSITION_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipOlahLargerNetwork"
      component={ClipOlahLargerNetwork}
      durationInFrames={CLIP_OLAH_LARGERNET_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipOlahBullshit"
      component={ClipOlahBullshit}
      durationInFrames={CLIP_OLAH_BULLSHIT_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipOlahInductionBump"
      component={ClipOlahInductionBump}
      durationInFrames={CLIP_OLAH_INDUCTION_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipOlahNeuroscienceEdge"
      component={ClipOlahNeuroscienceEdge}
      durationInFrames={CLIP_OLAH_NEURO_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipOlahlexGrowVsProgram"
      component={ClipOlahlexGrowVsProgram}
      durationInFrames={CLIP_OLAHLEX_GROW_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipOlahlexTrumpNeuron"
      component={ClipOlahlexTrumpNeuron}
      durationInFrames={CLIP_OLAHLEX_TRUMP_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipOlahlexWord2vecQuiz"
      component={ClipOlahlexWord2vecQuiz}
      durationInFrames={CLIP_OLAHLEX_W2V_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipOlahlexSuperposition"
      component={ClipOlahlexSuperposition}
      durationInFrames={CLIP_OLAHLEX_SUPERPOS_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipOlahlexCaloricTheory"
      component={ClipOlahlexCaloricTheory}
      durationInFrames={CLIP_OLAHLEX_CALORIC_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipOlahlexHintonJoke"
      component={ClipOlahlexHintonJoke}
      durationInFrames={CLIP_OLAHLEX_HINTON_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipSpotifyIdePrediction"
      component={ClipSpotifyIdePrediction}
      durationInFrames={CLIP_SPOTIFY_IDE_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipSpotifyJudgeTrick"
      component={ClipSpotifyJudgeTrick}
      durationInFrames={CLIP_SPOTIFY_JUDGE_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipSpotifyMonorepoScale"
      component={ClipSpotifyMonorepoScale}
      durationInFrames={CLIP_SPOTIFY_MONOREPO_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipSpotifyAiAuthored"
      component={ClipSpotifyAiAuthored}
      durationInFrames={CLIP_SPOTIFY_AI_AUTHORED_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipSpotifyLovedPart"
      component={ClipSpotifyLovedPart}
      durationInFrames={CLIP_SPOTIFY_LOVED_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipDarioExponential"
      component={ClipDarioExponential}
      durationInFrames={CLIP_DARIO_EXPONENTIAL_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipDarioMythos"
      component={ClipDarioMythos}
      durationInFrames={CLIP_DARIO_MYTHOS_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipDarioJobs"
      component={ClipDarioJobs}
      durationInFrames={CLIP_DARIO_JOBS_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipDarioCollapseRisk"
      component={ClipDarioCollapseRisk}
      durationInFrames={CLIP_DARIO_COLLAPSE_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipDarioComputeMath"
      component={ClipDarioComputeMath}
      durationInFrames={CLIP_DARIO_COMPUTE_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipStanfordTrolls"
      component={ClipStanfordTrolls}
      durationInFrames={CLIP_STANFORD_TROLLS_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipStanfordChatgpt"
      component={ClipStanfordChatgpt}
      durationInFrames={CLIP_STANFORD_CHATGPT_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipStanfordElectricity"
      component={ClipStanfordElectricity}
      durationInFrames={CLIP_STANFORD_ELECTRICITY_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipStanfordMath"
      component={ClipStanfordMath}
      durationInFrames={CLIP_STANFORD_MATH_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipStanfordPower"
      component={ClipStanfordPower}
      durationInFrames={CLIP_STANFORD_POWER_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipPerplexityAnthropicPrediction"
      component={ClipPerplexityAnthropicPrediction}
      durationInFrames={CLIP_PERPLEXITY_ANTHROPIC_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipPerplexityAmazonMistake"
      component={ClipPerplexityAmazonMistake}
      durationInFrames={CLIP_PERPLEXITY_AMAZON_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipPerplexityMicronMeta"
      component={ClipPerplexityMicronMeta}
      durationInFrames={CLIP_PERPLEXITY_MICRON_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipPerplexityExportControls"
      component={ClipPerplexityExportControls}
      durationInFrames={CLIP_PERPLEXITY_EXPORT_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipPerplexityHeadcountRatio"
      component={ClipPerplexityHeadcountRatio}
      durationInFrames={CLIP_PERPLEXITY_HEADCOUNT_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipPerplexityAgentTraffic"
      component={ClipPerplexityAgentTraffic}
      durationInFrames={CLIP_PERPLEXITY_AGENTTRAFFIC_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipPerplexityHookTestA"
      component={ClipPerplexityHookTestA}
      durationInFrames={CLIP_PERPLEXITY_HOOKTEST_A_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipPerplexityHookTestB"
      component={ClipPerplexityHookTestB}
      durationInFrames={CLIP_PERPLEXITY_HOOKTEST_B_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipPerplexityHookTestC"
      component={ClipPerplexityHookTestC}
      durationInFrames={CLIP_PERPLEXITY_HOOKTEST_C_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipGrowwFailedStartups"
      component={ClipGrowwFailedStartups}
      durationInFrames={CLIP_GROWW_FAILED_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipGrowwHundredToSixHundred"
      component={ClipGrowwHundredToSixHundred}
      durationInFrames={CLIP_GROWW_100TO600_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipGrowwZeroRevenue"
      component={ClipGrowwZeroRevenue}
      durationInFrames={CLIP_GROWW_ZEROREV_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipGrowwOrganicGrowth"
      component={ClipGrowwOrganicGrowth}
      durationInFrames={CLIP_GROWW_ORGANIC_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipGrowwLoveOrHate"
      component={ClipGrowwLoveOrHate}
      durationInFrames={CLIP_GROWW_LOVEHATE_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipGrowwAiTeamsize"
      component={ClipGrowwAiTeamsize}
      durationInFrames={CLIP_GROWW_AITEAM_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMeeshoNumberOne"
      component={ClipMeeshoNumberOne}
      durationInFrames={CLIP_MEESHO_NUMBERONE_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMeesho10mWhatsapp"
      component={ClipMeesho10mWhatsapp}
      durationInFrames={CLIP_MEESHO_10MWA_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMeeshoZeroMarketing"
      component={ClipMeeshoZeroMarketing}
      durationInFrames={CLIP_MEESHO_ZEROMKT_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMeeshoNeverSpoke"
      component={ClipMeeshoNeverSpoke}
      durationInFrames={CLIP_MEESHO_NEVERSPOKE_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMeeshoKilledBusiness"
      component={ClipMeeshoKilledBusiness}
      durationInFrames={CLIP_MEESHO_KILLED_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMeesho10mTo100m"
      component={ClipMeesho10mTo100m}
      durationInFrames={CLIP_MEESHO_10M100M_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipEmergentFlatline"
      component={ClipEmergentFlatline}
      durationInFrames={CLIP_EMERGENT_FLATLINE_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAllinAnthropic3T"
      component={ClipAllinAnthropic3T}
      durationInFrames={CLIP_ALLIN_ANTHROPIC_3T_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAllinNeverSeenThis"
      component={ClipAllinNeverSeenThis}
      durationInFrames={CLIP_ALLIN_NEVER_SEEN_THIS_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAllinZuckFlubbed"
      component={ClipAllinZuckFlubbed}
      durationInFrames={CLIP_ALLIN_ZUCK_FLUBBED_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAllinChinaRestrict"
      component={ClipAllinChinaRestrict}
      durationInFrames={CLIP_ALLIN_CHINA_RESTRICT_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAllinTrumpAccounts"
      component={ClipAllinTrumpAccounts}
      durationInFrames={CLIP_ALLIN_TRUMP_ACCOUNTS_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAllinEquityForKids"
      component={ClipAllinEquityForKids}
      durationInFrames={CLIP_ALLIN_EQUITY_FOR_KIDS_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipHhillFalcon1Orbit"
      component={ClipHhillFalcon1Orbit}
      durationInFrames={CLIP_HHILL_FALCON1_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipHhillReusableRocket"
      component={ClipHhillReusableRocket}
      durationInFrames={CLIP_HHILL_REUSABLE_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="AppleSuesBlueprint"
      component={AppleSuesBlueprint}
      durationInFrames={APPLE_SUES_DURATION}
      fps={APPLE_SUES_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="CopilotCoupleBlueprint"
      component={CopilotCoupleBlueprint}
      durationInFrames={COPILOT_COUPLE_DURATION}
      fps={COPILOT_COUPLE_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="MuskAnthropicBlueprint"
      component={MuskAnthropicBlueprint}
      durationInFrames={MUSK_ANTHROPIC_DURATION}
      fps={MUSK_ANTHROPIC_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="MuseBacklashBlueprint"
      component={MuseBacklashBlueprint}
      durationInFrames={MUSE_BACKLASH_DURATION}
      fps={MUSE_BACKLASH_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="FamilyAiBlueprint"
      component={FamilyAiBlueprint}
      durationInFrames={FAMILY_AI_DURATION}
      fps={FAMILY_AI_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipHhillMultiplanetaryLife"
      component={ClipHhillMultiplanetaryLife}
      durationInFrames={CLIP_HHILL_MULTIPLANETARY_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLennySplitInTwo"
      component={ClipLennySplitInTwo}
      durationInFrames={CLIP_LENNY_SPLIT_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLennyBurnoutSurge"
      component={ClipLennyBurnoutSurge}
      durationInFrames={CLIP_LENNY_BURNOUT_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLennyNobodyRecommends"
      component={ClipLennyNobodyRecommends}
      durationInFrames={CLIP_LENNY_NPS_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLennyBrainRot"
      component={ClipLennyBrainRot}
      durationInFrames={CLIP_LENNY_BRAINROT_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLennyRealFear"
      component={ClipLennyRealFear}
      durationInFrames={CLIP_LENNY_FEAR_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLennyFoundersHappiest"
      component={ClipLennyFoundersHappiest}
      durationInFrames={CLIP_LENNY_FOUNDERS_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKarpathyNoCode"
      component={ClipKarpathyNoCode}
      durationInFrames={CLIP_KARPATHY_NOCODE + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKarpathyWhisperTeams"
      component={ClipKarpathyWhisperTeams}
      durationInFrames={CLIP_KARPATHY_WHISPER + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKarpathyDobby"
      component={ClipKarpathyDobby}
      durationInFrames={CLIP_KARPATHY_DOBBY + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKarpathyOutOfJob"
      component={ClipKarpathyOutOfJob}
      durationInFrames={CLIP_KARPATHY_OUTOFJOB + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKarpathyJevons"
      component={ClipKarpathyJevons}
      durationInFrames={CLIP_KARPATHY_JEVONS + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKarpathyAtoms"
      component={ClipKarpathyAtoms}
      durationInFrames={CLIP_KARPATHY_ATOMS + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipArmstrongBitcoinOrigin"
      component={ClipArmstrongBitcoinOrigin}
      durationInFrames={CLIP_ARMSTRONG_BITCOIN + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipArmstrongIndiaTax"
      component={ClipArmstrongIndiaTax}
      durationInFrames={CLIP_ARMSTRONG_INDIATAX + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipArmstrongHedonicTreadmill"
      component={ClipArmstrongHedonicTreadmill}
      durationInFrames={CLIP_ARMSTRONG_TREADMILL + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipArmstrongGuillotineParable"
      component={ClipArmstrongGuillotineParable}
      durationInFrames={CLIP_ARMSTRONG_GUILLOTINE + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipArmstrongShortAi"
      component={ClipArmstrongShortAi}
      durationInFrames={CLIP_ARMSTRONG_SHORTAI + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipArmstrongSleepDrug"
      component={ClipArmstrongSleepDrug}
      durationInFrames={CLIP_ARMSTRONG_SLEEPDRUG + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipArmstrongDollarStockPick"
      component={ClipArmstrongDollarStockPick}
      durationInFrames={CLIP_ARMSTRONG_STOCKPICK + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipPichai5Years"
      component={ClipPichai5Years}
      durationInFrames={CLIP_PICHAI_5YEARS + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipPichaiBacklash"
      component={ClipPichaiBacklash}
      durationInFrames={CLIP_PICHAI_BACKLASH + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipPichaiGraduates"
      component={ClipPichaiGraduates}
      durationInFrames={CLIP_PICHAI_GRADUATES + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipPichaiRadiologist"
      component={ClipPichaiRadiologist}
      durationInFrames={CLIP_PICHAI_RADIOLOGIST + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipPichaiTpuRivals"
      component={ClipPichaiTpuRivals}
      durationInFrames={CLIP_PICHAI_TPU + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipPichaiAgiPilled"
      component={ClipPichaiAgiPilled}
      durationInFrames={CLIP_PICHAI_AGI + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipEmergent9monthsHundredM"
      component={ClipEmergent9monthsHundredM}
      durationInFrames={CLIP_EMERGENT_9MO_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipEmergent87Companies"
      component={ClipEmergent87Companies}
      durationInFrames={CLIP_EMERGENT_87CO_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipEmergentPlaneDelivery"
      component={ClipEmergentPlaneDelivery}
      durationInFrames={CLIP_EMERGENT_PLANE_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipEmergentVcRejection"
      component={ClipEmergentVcRejection}
      durationInFrames={CLIP_EMERGENT_VC_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipEmergentRewrote3x"
      component={ClipEmergentRewrote3x}
      durationInFrames={CLIP_EMERGENT_REWROTE_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipIitEdtechRejection"
      component={ClipIitEdtechRejection}
      durationInFrames={CLIP_IIT_EDTECH_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipIitDeflectionRates"
      component={ClipIitDeflectionRates}
      durationInFrames={CLIP_IIT_DEFLECTION_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipIitDoordash8people"
      component={ClipIitDoordash8people}
      durationInFrames={CLIP_IIT_DOORDASH_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipIitKaggleBanned"
      component={ClipIitKaggleBanned}
      durationInFrames={CLIP_IIT_KAGGLE_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipIitBurningBoats"
      component={ClipIitBurningBoats}
      durationInFrames={CLIP_IIT_BOATS_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipIit7xEngineers"
      component={ClipIit7xEngineers}
      durationInFrames={CLIP_IIT_7X_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipZeptoFirstPrinciples"
      component={ClipZeptoFirstPrinciples}
      durationInFrames={CLIP_ZEPTO_FIRSTPRIN_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipZeptoStanfordDropout"
      component={ClipZeptoStanfordDropout}
      durationInFrames={CLIP_ZEPTO_STANFORD_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipZeptoApartmentStore"
      component={ClipZeptoApartmentStore}
      durationInFrames={CLIP_ZEPTO_APARTMENT_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipZepto10xVolume"
      component={ClipZepto10xVolume}
      durationInFrames={CLIP_ZEPTO_10X_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipZeptoLargestFvSeller"
      component={ClipZeptoLargestFvSeller}
      durationInFrames={CLIP_ZEPTO_FVSELLER_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipZeptoHiddenAdBiz"
      component={ClipZeptoHiddenAdBiz}
      durationInFrames={CLIP_ZEPTO_ADBIZ_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipHarshilTrustTouchpoint"
      component={ClipHarshilTrustTouchpoint}
      durationInFrames={CLIP_HARSHIL_TRUST_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipHarshilCashVsDigital"
      component={ClipHarshilCashVsDigital}
      durationInFrames={CLIP_HARSHIL_CASH_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipHarshilYearToTransact"
      component={ClipHarshilYearToTransact}
      durationInFrames={CLIP_HARSHIL_YEAR_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipHarshilBankPulledPlug"
      component={ClipHarshilBankPulledPlug}
      durationInFrames={CLIP_HARSHIL_BANK_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipHarshilFdProfitable"
      component={ClipHarshilFdProfitable}
      durationInFrames={CLIP_HARSHIL_FD_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipHarshil60bTo180b"
      component={ClipHarshil60bTo180b}
      durationInFrames={CLIP_HARSHIL_60B_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipNavalPanelGstack"
      component={ClipNavalPanelGstack}
      durationInFrames={CLIP_NAVAL_GSTACK_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipNavalPanelAiCost"
      component={ClipNavalPanelAiCost}
      durationInFrames={CLIP_NAVAL_AICOST_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipNavalPanelBreadline"
      component={ClipNavalPanelBreadline}
      durationInFrames={CLIP_NAVAL_BREADLINE_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipNavalPanelCovid"
      component={ClipNavalPanelCovid}
      durationInFrames={CLIP_NAVAL_COVID_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipNavalPanelFortune500"
      component={ClipNavalPanelFortune500}
      durationInFrames={CLIP_NAVAL_FORTUNE500_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipNavalPanelLsdMode"
      component={ClipNavalPanelLsdMode}
      durationInFrames={CLIP_NAVAL_LSD_DURATION + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLaneOutroPreview"
      component={ClipLaneOutro}
      durationInFrames={Math.round(CLIP_LANE_OUTRO_DURATION_SECONDS * 30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="Gallery-BrandAsset1"
      component={GalleryBrandAsset1}
      durationInFrames={90}
      fps={30}
      width={1080}
      height={1080}
    />
    {GALLERY_ITEMS.map(({ id, Component, width, height, duration }) => (
      <Composition key={id} id={id} component={Component} durationInFrames={duration} fps={30} width={width} height={height} />
    ))}
  </>
));