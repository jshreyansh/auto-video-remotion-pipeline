import {registerRoot, Composition} from "remotion";
import { ClipSkydiveSamYourComputer, ClipSkydiveTwoHours, ClipSkydiveEntireScreen, ClipSkydiveWeeksOfPain, ClipSkydiveRipKeyboard, ClipSkydiveNeverUsedIllustrator, ClipSkydiveLostForever, SKYDIVE_DURATIONS } from "./clip-skydive";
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
import { RobloxAiBlueprint, DURATION as ROBLOX_AI_DURATION, FPS as ROBLOX_AI_FPS } from "./roblox-ai-blueprint";
import { AstryxBlueprint, DURATION as ASTRYX_DURATION, FPS as ASTRYX_FPS } from "./astryx-blueprint";
import { BuzzBlueprint, DURATION as BUZZ_DURATION, FPS as BUZZ_FPS } from "./buzz-blueprint";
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
import { ClipOlahlexCardTestA, DURATION as CLIP_OLAHLEX_CARD_A_DURATION } from "./clip-olahlex-card-test-a";
import { ClipOlahlexCardTestB, DURATION as CLIP_OLAHLEX_CARD_B_DURATION } from "./clip-olahlex-card-test-b";
import { ClipOlahlexCardTestC, DURATION as CLIP_OLAHLEX_CARD_C_DURATION } from "./clip-olahlex-card-test-c";
import { ClipMuskCaptionTestA, DURATION as CLIP_MUSK_CAPTION_A_DURATION } from "./clip-musk-caption-test-a";
import { ClipMuskCaptionTestB, DURATION as CLIP_MUSK_CAPTION_B_DURATION } from "./clip-musk-caption-test-b";
import { ClipMuskCaptionTestC, DURATION as CLIP_MUSK_CAPTION_C_DURATION } from "./clip-musk-caption-test-c";
import { ClipLovableDurTestA1, DURATION as CLIP_LOVABLE_DUR_A1_DURATION } from "./clip-lovable-dur-test-a1";
import { ClipLovableDurTestA2, DURATION as CLIP_LOVABLE_DUR_A2_DURATION } from "./clip-lovable-dur-test-a2";
import { ClipLovableDurTestB1, DURATION as CLIP_LOVABLE_DUR_B1_DURATION } from "./clip-lovable-dur-test-b1";
import { ClipLovableDurTestB2, DURATION as CLIP_LOVABLE_DUR_B2_DURATION } from "./clip-lovable-dur-test-b2";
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
import { ClipMuskWorstPerson, DURATION as CLIP_MUSK_WORST_PERSON } from "./clip-musk-worst-person";
import { ClipMuskEmptyShell, DURATION as CLIP_MUSK_EMPTY_SHELL } from "./clip-musk-empty-shell";
import { ClipMuskFlatOutLied, DURATION as CLIP_MUSK_FLAT_OUT_LIED } from "./clip-musk-flat-out-lied";
import { ClipMuskPureHell, DURATION as CLIP_MUSK_PURE_HELL } from "./clip-musk-pure-hell";
import { ClipMuskNotOnePerson, DURATION as CLIP_MUSK_NOT_ONE_PERSON } from "./clip-musk-not-one-person";
import { ClipMuskBarbecueFactory, DURATION as CLIP_MUSK_BARBECUE_FACTORY } from "./clip-musk-barbecue-factory";
import { ClipFounderyEquitySplit, DURATION as CLIP_FOUNDERY_EQUITY_SPLIT } from "./clip-foundery-equity-split";
import { ClipFounderyOurFault, DURATION as CLIP_FOUNDERY_OUR_FAULT } from "./clip-foundery-our-fault";
import { ClipFounderyDrugsAnalogy, DURATION as CLIP_FOUNDERY_DRUGS_ANALOGY } from "./clip-foundery-drugs-analogy";
import { ClipFounderyRichKid, DURATION as CLIP_FOUNDERY_RICH_KID } from "./clip-foundery-rich-kid";
import { ClipFounderyComeback, DURATION as CLIP_FOUNDERY_COMEBACK } from "./clip-foundery-comeback";
import { ClipFounderyPhilosophicalHigh, DURATION as CLIP_FOUNDERY_PHILOSOPHICAL_HIGH } from "./clip-foundery-philosophical-high";
import { ClipMrbeastDeafDaddy, DURATION as CLIP_MRBEAST_DEAF_DADDY } from "./clip-mrbeast-deaf-daddy";
import { ClipMrbeastChildLaborReveal, DURATION as CLIP_MRBEAST_CHILDLABOR_REVEAL } from "./clip-mrbeast-child-labor-reveal";
import { ClipMrbeastChildLaborResults, DURATION as CLIP_MRBEAST_CHILDLABOR_RESULTS } from "./clip-mrbeast-child-labor-results";
import { ClipMrbeast850mViewers, DURATION as CLIP_MRBEAST_850M_VIEWERS } from "./clip-mrbeast-850m-viewers";
import { ClipMrbeastOnlyfansStat, DURATION as CLIP_MRBEAST_ONLYFANS } from "./clip-mrbeast-onlyfans-stat";
import { ClipMrbeastDinoAiClone, DURATION as CLIP_MRBEAST_DINO } from "./clip-mrbeast-dino-ai-clone";
import { ClipMrbeastZuckColosseum, DURATION as CLIP_MRBEAST_ZUCK_COLOSSEUM } from "./clip-mrbeast-zuck-colosseum";
import { ClipKalanickPirateNavy, DURATION as CLIP_KALANICK_PIRATE_NAVY } from "./clip-kalanick-pirate-navy";
import { ClipKalanickShoplifting, DURATION as CLIP_KALANICK_SHOPLIFTING } from "./clip-kalanick-shoplifting";
import { ClipKalanickAnchorFundraise, DURATION as CLIP_KALANICK_ANCHOR_FUNDRAISE } from "./clip-kalanick-anchor-fundraise";
import { ClipKalanickScaleCollapse, DURATION as CLIP_KALANICK_SCALE_COLLAPSE } from "./clip-kalanick-scale-collapse";
import { ClipKalanickBezosAmazons, DURATION as CLIP_KALANICK_BEZOS_AMAZONS } from "./clip-kalanick-bezos-amazons";
import { ClipKalanickFoodComputer, DURATION as CLIP_KALANICK_FOOD_COMPUTER } from "./clip-kalanick-food-computer";
import { ClipKalanickBreakupMetaphor, DURATION as CLIP_KALANICK_BREAKUP_METAPHOR } from "./clip-kalanick-breakup-metaphor";
import { ClipMuskChimps, DURATION as CLIP_MUSK_CHIMPS } from "./clip-musk-chimps";
import { ClipMuskDoomAccept, DURATION as CLIP_MUSK_DOOM_ACCEPT } from "./clip-musk-doom-accept";
import { ClipMuskHeatDeath, DURATION as CLIP_MUSK_HEAT_DEATH } from "./clip-musk-heat-death";
import { ClipMuskRocketRisk, DURATION as CLIP_MUSK_ROCKET_RISK } from "./clip-musk-rocket-risk";
import { ClipMuskAltmanBetrayal, DURATION as CLIP_MUSK_ALTMAN_BETRAYAL } from "./clip-musk-altman-betrayal";
import { ClipMuskRoadToHell, DURATION as CLIP_MUSK_ROAD_TO_HELL } from "./clip-musk-road-to-hell";
import { ClipAltmanAuthoritarianism, DURATION as CLIP_ALTMAN_AUTHORITARIANISM } from "./clip-altman-authoritarianism";
import { ClipAltmanDeathStar, DURATION as CLIP_ALTMAN_DEATH_STAR } from "./clip-altman-death-star";
import { ClipAltmanGoogleSurvive, DURATION as CLIP_ALTMAN_GOOGLE_SURVIVE } from "./clip-altman-google-survive";
import { ClipAltmanTiktok, DURATION as CLIP_ALTMAN_TIKTOK } from "./clip-altman-tiktok";
import { ClipAltmanSingularity, DURATION as CLIP_ALTMAN_SINGULARITY } from "./clip-altman-singularity";
import { ClipAltmanCannon, DURATION as CLIP_ALTMAN_CANNON } from "./clip-altman-cannon";
import { ClipAltmanMasa, DURATION as CLIP_ALTMAN_MASA } from "./clip-altman-masa";
import { ClipJensenFryTextbooks, DURATION as CLIP_JENSEN_FRY_TEXTBOOKS } from "./clip-jensen-fry-textbooks";
import { ClipJensenSegaYouGotIt, DURATION as CLIP_JENSEN_SEGA_YOU_GOT_IT } from "./clip-jensen-sega-you-got-it";
import { ClipJensenFounderMode, DURATION as CLIP_JENSEN_FOUNDER_MODE } from "./clip-jensen-founder-mode";
import { ClipJensenAiBackwards, DURATION as CLIP_JENSEN_AI_BACKWARDS } from "./clip-jensen-ai-backwards";
import { ClipJensenLongDivision, DURATION as CLIP_JENSEN_LONG_DIVISION } from "./clip-jensen-long-division";
import { ClipJensenBarelyKnow, DURATION as CLIP_JENSEN_BARELY_KNOW } from "./clip-jensen-barely-know";
import { ClipJensenOvercomeToday, DURATION as CLIP_JENSEN_OVERCOME_TODAY } from "./clip-jensen-overcome-today";
import { ClipBorisNeuronsInjection, DURATION as CLIP_BORIS_NEURONS_INJECTION } from "./clip-boris-neurons-injection";
import { ClipBorisDeleted80, DURATION as CLIP_BORIS_DELETED_80 } from "./clip-boris-deleted-80";
import { ClipBorisBirthStory, DURATION as CLIP_BORIS_BIRTH_STORY } from "./clip-boris-birth-story";
import { ClipBorisBunRewrite, DURATION as CLIP_BORIS_BUN_REWRITE } from "./clip-boris-bun-rewrite";
import { ClipBorisOpusDraws, DURATION as CLIP_BORIS_OPUS_DRAWS } from "./clip-boris-opus-draws";
import { ClipBorisTwoWeekTask, DURATION as CLIP_BORIS_TWO_WEEK_TASK } from "./clip-boris-two-week-task";
import { ClipBorisAbstractionPolice, DURATION as CLIP_BORIS_ABSTRACTION_POLICE } from "./clip-boris-abstraction-police";
import { ClipAltman3moTo7min, DURATION as CLIP_ALTMAN_3MO_7MIN } from "./clip-altman-3mo-7min";
import { ClipAltmanBiggestSecret, DURATION as CLIP_ALTMAN_BIGGEST_SECRET } from "./clip-altman-biggest-secret";
import { ClipAltmanAgi5045, DURATION as CLIP_ALTMAN_AGI_5045 } from "./clip-altman-agi-5045";
import { ClipAltmanHfRealdeal, DURATION as CLIP_ALTMAN_HF_REALDEAL } from "./clip-altman-hf-realdeal";
import { ClipAltmanTwitterHaters, DURATION as CLIP_ALTMAN_TWITTER_HATERS } from "./clip-altman-twitter-haters";
import { ClipAltmanTokenGrowth, DURATION as CLIP_ALTMAN_TOKEN_GROWTH } from "./clip-altman-token-growth";
import { ClipAltmanMessageBottle, DURATION as CLIP_ALTMAN_MESSAGE_BOTTLE } from "./clip-altman-message-bottle";
import { ClipThielAirlinesGoogle, DURATION as CLIP_THIEL_AIRLINES_GOOGLE } from "./clip-thiel-airlines-google";
import { ClipMuskFirstPrinciples, DURATION as CLIP_MUSK_FIRST_PRINCIPLES } from "./clip-musk-first-principles";
import { ClipAltmanIdeaFormula, DURATION as CLIP_ALTMAN_IDEA_FORMULA } from "./clip-altman-idea-formula";
import { ClipAltmanBadIdeas, DURATION as CLIP_ALTMAN_BAD_IDEAS } from "./clip-altman-bad-ideas";
import { ClipAltmanLoveUsers, DURATION as CLIP_ALTMAN_LOVE_USERS } from "./clip-altman-love-users";
import { ClipAltmanFanaticalPinterest, DURATION as CLIP_ALTMAN_FANATICAL_PINTEREST } from "./clip-altman-fanatical-pinterest";
import { ClipMoskovitzSocialNetworkMyth, DURATION as CLIP_MOSKOVITZ_SOCIAL_NETWORK_MYTH } from "./clip-moskovitz-social-network-myth";
import { ClipMoskovitzMoreCommitted, DURATION as CLIP_MOSKOVITZ_MORE_COMMITTED } from "./clip-moskovitz-more-committed";
import { ClipMoskovitzEquityMath, DURATION as CLIP_MOSKOVITZ_EQUITY_MATH } from "./clip-moskovitz-equity-math";
import { ClipAltmanWhyNowReframe, DURATION as CLIP_ALTMAN_WHY_NOW_REFRAME } from "./clip-altman-why-now-reframe";
import { ClipAltmanWhyNowShockstat, DURATION as CLIP_ALTMAN_WHY_NOW_SHOCKSTAT } from "./clip-altman-why-now-shockstat";
import { ClipAltmanWhyNowQuestion, DURATION as CLIP_ALTMAN_WHY_NOW_QUESTION } from "./clip-altman-why-now-question";
import { ClipThielSmallMarketsReframe, DURATION as CLIP_THIEL_SMALL_MARKETS_REFRAME } from "./clip-thiel-small-markets-reframe";
import { ClipThielSmallMarketsShockstat, DURATION as CLIP_THIEL_SMALL_MARKETS_SHOCKSTAT } from "./clip-thiel-small-markets-shockstat";
import { ClipThielSmallMarketsQuestion, DURATION as CLIP_THIEL_SMALL_MARKETS_QUESTION } from "./clip-thiel-small-markets-question";
import { ClipThielPaypalDcfReframe, DURATION as CLIP_THIEL_PAYPAL_DCF_REFRAME } from "./clip-thiel-paypal-dcf-reframe";
import { ClipThielPaypalDcfShockstat, DURATION as CLIP_THIEL_PAYPAL_DCF_SHOCKSTAT } from "./clip-thiel-paypal-dcf-shockstat";
import { ClipThielPaypalDcfQuestion, DURATION as CLIP_THIEL_PAYPAL_DCF_QUESTION } from "./clip-thiel-paypal-dcf-question";
import { ClipWaveformAppleOpenaiReframe, DURATION as CLIP_WAVEFORM_APPLE_OPENAI_REFRAME } from "./clip-waveform-apple-openai-reframe";
import { ClipWaveformAppleOpenaiShockstat, DURATION as CLIP_WAVEFORM_APPLE_OPENAI_SHOCKSTAT } from "./clip-waveform-apple-openai-shockstat";
import { ClipWaveformAppleOpenaiQuestion, DURATION as CLIP_WAVEFORM_APPLE_OPENAI_QUESTION } from "./clip-waveform-apple-openai-question";
import { ClipWaveformSelfInvestigationReframe, DURATION as CLIP_WAVEFORM_SELF_INVESTIGATION_REFRAME } from "./clip-waveform-self-investigation-reframe";
import { ClipWaveformSelfInvestigationShockstat, DURATION as CLIP_WAVEFORM_SELF_INVESTIGATION_SHOCKSTAT } from "./clip-waveform-self-investigation-shockstat";
import { ClipWaveformSelfInvestigationQuestion, DURATION as CLIP_WAVEFORM_SELF_INVESTIGATION_QUESTION } from "./clip-waveform-self-investigation-question";
import { ClipHardforkAiHitpieceReframe, DURATION as CLIP_HARDFORK_AI_HITPIECE_REFRAME } from "./clip-hardfork-ai-hitpiece-reframe";
import { ClipHardforkAiHitpieceShockstat, DURATION as CLIP_HARDFORK_AI_HITPIECE_SHOCKSTAT } from "./clip-hardfork-ai-hitpiece-shockstat";
import { ClipHardforkAiHitpieceQuestion, DURATION as CLIP_HARDFORK_AI_HITPIECE_QUESTION } from "./clip-hardfork-ai-hitpiece-question";
import { ClipBorisLoopsAbstraction, DURATION as CLIP_BORIS_LOOPS_ABSTRACTION } from "./clip-boris-loops-abstraction";
import { ClipBoris8xBottleneck, DURATION as CLIP_BORIS_8X_BOTTLENECK } from "./clip-boris-8x-bottleneck";
import { ClipBorisScalingAgents, DURATION as CLIP_BORIS_SCALING_AGENTS } from "./clip-boris-scaling-agents";
import { ClipBorisSubagents, DURATION as CLIP_BORIS_SUBAGENTS } from "./clip-boris-subagents";
import { ClipBorisDynamicWorkflows, DURATION as CLIP_BORIS_DYNAMIC_WORKFLOWS } from "./clip-boris-dynamic-workflows";
import { ClipBorisRoi, DURATION as CLIP_BORIS_ROI } from "./clip-boris-roi";
import { ClipBorisEvalsVibes, DURATION as CLIP_BORIS_EVALS_VIBES } from "./clip-boris-evals-vibes";
import { ClipWangGoliathGoliath, DURATION as CLIP_WANG_GOLIATH_GOLIATH } from "./clip-wang-goliath-goliath";
import { ClipWangCatsDigitalGod, DURATION as CLIP_WANG_CATS_DIGITAL_GOD } from "./clip-wang-cats-digital-god";
import { ClipWangVisionScarce, DURATION as CLIP_WANG_VISION_SCARCE } from "./clip-wang-vision-scarce";
import { ClipWang8xCheaperOpus, DURATION as CLIP_WANG_8X_CHEAPER_OPUS } from "./clip-wang-8x-cheaper-opus";
import { ClipWangTalentDensity, DURATION as CLIP_WANG_TALENT_DENSITY } from "./clip-wang-talent-density";
import { ClipWangOnceInCiv, DURATION as CLIP_WANG_ONCE_IN_CIV } from "./clip-wang-once-in-civ";
import { ClipWangTrillionAgents, DURATION as CLIP_WANG_TRILLION_AGENTS } from "./clip-wang-trillion-agents";
import { ClipThielHollywoodPitch, DURATION as CLIP_THIEL_HOLLYWOOD_PITCH } from "./clip-thiel-hollywood-pitch";
import { ClipThielAnnaKarenina, DURATION as CLIP_THIEL_ANNA_KARENINA } from "./clip-thiel-anna-karenina";
import { ClipThielLastMover, DURATION as CLIP_THIEL_LAST_MOVER } from "./clip-thiel-last-mover";
import { ClipThielPhysicistWright, DURATION as CLIP_THIEL_PHYSICIST_WRIGHT } from "./clip-thiel-physicist-wright";
import { ClipThielMovieStarStat, DURATION as CLIP_THIEL_MOVIE_STAR_STAT } from "./clip-thiel-movie-star-stat";
import { ClipThielAlcatrazStory, DURATION as CLIP_THIEL_ALCATRAZ_STORY } from "./clip-thiel-alcatraz-story";
import { WaddleBlueprint, DURATION as WADDLE_DURATION } from "./waddle-blueprint";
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
import { OrbitshiftExplainerBlueprint, DURATION as ORBITSHIFT_EXPLAINER_DURATION, FPS as ORBITSHIFT_EXPLAINER_FPS } from "./orbitshift-explainer-blueprint";
import { ClipLaneOutro, CLIP_LANE_OUTRO_DURATION_SECONDS } from "./components/clip-lane-outro";
import { ClipMuskAi5Years, DURATION as CLIP_MUSK_AI_5YEARS } from "./clip-musk-ai-5years";
import { ClipMuskMoney2036, DURATION as CLIP_MUSK_MONEY_2036 } from "./clip-musk-money-2036";
import { ClipMuskPdoom, DURATION as CLIP_MUSK_PDOOM } from "./clip-musk-pdoom";
import { ClipMuskStockfish, DURATION as CLIP_MUSK_STOCKFISH } from "./clip-musk-stockfish";
import { ClipMuskCivilWar, DURATION as CLIP_MUSK_CIVIL_WAR } from "./clip-musk-civil-war";
import { ClipMuskAppleJobs, DURATION as CLIP_MUSK_APPLE_JOBS } from "./clip-musk-apple-jobs";
import { ClipSteveJobsBusinessFolklore, ClipSteveJobsMouse, ClipSteveJobsProcess, ClipSteveJobsAPlayers, ClipSteveJobsFeedback, ClipSteveJobsMicrosoft, ClipSteveJobsArtists, STEVE_JOBS_DURATIONS } from "./clip-steve-jobs-best-seven";
import { ClipMuskRobotBattles, DURATION as CLIP_MUSK_ROBOT_BATTLES } from "./clip-musk-robot-battles";
import { ClipAnyboticsRobotDogs, DURATION as CLIP_ANYBOTICS_ROBOT_DOGS } from "./clip-anybotics-robot-dogs";
import { Clip1xHardTakeoff, DURATION as CLIP_1X_HARD_TAKEOFF } from "./clip-1x-hard-takeoff";
import { ClipBdChinaNo, DURATION as CLIP_BD_CHINA_NO } from "./clip-bd-china-no";
import { ClipAgilityDollarHour, DURATION as CLIP_AGILITY_DOLLAR_HOUR } from "./clip-agility-dollar-hour";
import { ClipBdAtlasBattery, DURATION as CLIP_BD_ATLAS_BATTERY } from "./clip-bd-atlas-battery";
import { ClipAgilityClanker, DURATION as CLIP_AGILITY_CLANKER } from "./clip-agility-clanker";
import { ClipGarrytanPersonalAgiThesis, DURATION as CLIP_GARRYTAN_PERSONAL_AGI_THESIS } from "./clip-garrytan-personal-agi-thesis";
import { ClipGarrytan400xProductivity, DURATION as CLIP_GARRYTAN_400X_PRODUCTIVITY } from "./clip-garrytan-400x-productivity";
import { ClipGarrytan2x100xClaude, DURATION as CLIP_GARRYTAN_2X_100X_CLAUDE } from "./clip-garrytan-2x-100x-claude";
import { ClipGarrytanHarryPotterMemory, DURATION as CLIP_GARRYTAN_HARRY_POTTER_MEMORY } from "./clip-garrytan-harry-potter-memory";
import { ClipGarrytanGarbageDumpSearch, DURATION as CLIP_GARRYTAN_GARBAGE_DUMP_SEARCH } from "./clip-garrytan-garbage-dump-search";
import { ClipGarrytanLoomBelongedMill, DURATION as CLIP_GARRYTAN_LOOM_BELONGED_MILL } from "./clip-garrytan-loom-belonged-mill";
import { ClipGarrytanFatherLaptopLibrary, DURATION as CLIP_GARRYTAN_FATHER_LAPTOP_LIBRARY } from "./clip-garrytan-father-laptop-library";
import { ClipGarrytanMadeUpCloser, DURATION as CLIP_GARRYTAN_MADE_UP_CLOSER } from "./clip-garrytan-made-up-closer";
import { ClipLovableArrGrowth, DURATION as CLIP_LOVABLE_ARR_GROWTH } from "./clip-lovable-arr-growth";
import { ClipLovableFixedPie, DURATION as CLIP_LOVABLE_FIXED_PIE } from "./clip-lovable-fixed-pie";
import { ClipLovableDogPortraits, DURATION as CLIP_LOVABLE_DOG_PORTRAITS } from "./clip-lovable-dog-portraits";
import { ClipLovableXrealitySaved, DURATION as CLIP_LOVABLE_XREALITY_SAVED } from "./clip-lovable-xreality-2m-saved";
import { ClipLovableQroup48h, DURATION as CLIP_LOVABLE_QROUP_48H } from "./clip-lovable-qroup-3m-48h";
import { ClipLovable99PercentThesis, DURATION as CLIP_LOVABLE_99_PERCENT_THESIS } from "./clip-lovable-99-percent-thesis";
import { ClipCcTeamTwoMonths, DURATION as CLIP_CC_TEAM_TWO_MONTHS } from "./clip-cc-team-two-months";
import { ClipCcTeam7080, DURATION as CLIP_CC_TEAM_7080 } from "./clip-cc-team-70-80";
import { ClipCcTeamTodoList, DURATION as CLIP_CC_TEAM_TODO_LIST } from "./clip-cc-team-todo-list";
import { ClipCcTeamDontObsess, DURATION as CLIP_CC_TEAM_DONT_OBSESS } from "./clip-cc-team-dont-obsess";
import { ClipCcTeamAquaCss, DURATION as CLIP_CC_TEAM_AQUA_CSS } from "./clip-cc-team-aqua-css";
import { ClipCcTeamPowerpoint, DURATION as CLIP_CC_TEAM_POWERPOINT } from "./clip-cc-team-powerpoint";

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
      id="RobloxAiBlueprint"
      component={RobloxAiBlueprint}
      durationInFrames={ROBLOX_AI_DURATION}
      fps={ROBLOX_AI_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="AstryxBlueprint"
      component={AstryxBlueprint}
      durationInFrames={ASTRYX_DURATION}
      fps={ASTRYX_FPS}
      width={1080}
      height={1920}
    />
    <Composition
      id="BuzzBlueprint"
      component={BuzzBlueprint}
      durationInFrames={BUZZ_DURATION}
      fps={BUZZ_FPS}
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
      id="ClipOlahlexCardTestA"
      component={ClipOlahlexCardTestA}
      durationInFrames={CLIP_OLAHLEX_CARD_A_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipOlahlexCardTestB"
      component={ClipOlahlexCardTestB}
      durationInFrames={CLIP_OLAHLEX_CARD_B_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipOlahlexCardTestC"
      component={ClipOlahlexCardTestC}
      durationInFrames={CLIP_OLAHLEX_CARD_C_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskCaptionTestA"
      component={ClipMuskCaptionTestA}
      durationInFrames={CLIP_MUSK_CAPTION_A_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskCaptionTestB"
      component={ClipMuskCaptionTestB}
      durationInFrames={CLIP_MUSK_CAPTION_B_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskCaptionTestC"
      component={ClipMuskCaptionTestC}
      durationInFrames={CLIP_MUSK_CAPTION_C_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLovableDurTestA1"
      component={ClipLovableDurTestA1}
      durationInFrames={CLIP_LOVABLE_DUR_A1_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLovableDurTestA2"
      component={ClipLovableDurTestA2}
      durationInFrames={CLIP_LOVABLE_DUR_A2_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLovableDurTestB1"
      component={ClipLovableDurTestB1}
      durationInFrames={CLIP_LOVABLE_DUR_B1_DURATION}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLovableDurTestB2"
      component={ClipLovableDurTestB2}
      durationInFrames={CLIP_LOVABLE_DUR_B2_DURATION}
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
      id="ClipMuskWorstPerson"
      component={ClipMuskWorstPerson}
      durationInFrames={CLIP_MUSK_WORST_PERSON + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskEmptyShell"
      component={ClipMuskEmptyShell}
      durationInFrames={CLIP_MUSK_EMPTY_SHELL + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskFlatOutLied"
      component={ClipMuskFlatOutLied}
      durationInFrames={CLIP_MUSK_FLAT_OUT_LIED + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskPureHell"
      component={ClipMuskPureHell}
      durationInFrames={CLIP_MUSK_PURE_HELL + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskNotOnePerson"
      component={ClipMuskNotOnePerson}
      durationInFrames={CLIP_MUSK_NOT_ONE_PERSON + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskBarbecueFactory"
      component={ClipMuskBarbecueFactory}
      durationInFrames={CLIP_MUSK_BARBECUE_FACTORY + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipFounderyEquitySplit"
      component={ClipFounderyEquitySplit}
      durationInFrames={CLIP_FOUNDERY_EQUITY_SPLIT + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipFounderyOurFault"
      component={ClipFounderyOurFault}
      durationInFrames={CLIP_FOUNDERY_OUR_FAULT + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipFounderyDrugsAnalogy"
      component={ClipFounderyDrugsAnalogy}
      durationInFrames={CLIP_FOUNDERY_DRUGS_ANALOGY + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipFounderyRichKid"
      component={ClipFounderyRichKid}
      durationInFrames={CLIP_FOUNDERY_RICH_KID + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipFounderyComeback"
      component={ClipFounderyComeback}
      durationInFrames={CLIP_FOUNDERY_COMEBACK + clipLaneOutroDurationInFrames(30)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipFounderyPhilosophicalHigh"
      component={ClipFounderyPhilosophicalHigh}
      durationInFrames={CLIP_FOUNDERY_PHILOSOPHICAL_HIGH + clipLaneOutroDurationInFrames(30)}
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
      id="ClipMrbeastDeafDaddy"
      component={ClipMrbeastDeafDaddy}
      durationInFrames={CLIP_MRBEAST_DEAF_DADDY + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMrbeastChildLaborReveal"
      component={ClipMrbeastChildLaborReveal}
      durationInFrames={CLIP_MRBEAST_CHILDLABOR_REVEAL + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMrbeastChildLaborResults"
      component={ClipMrbeastChildLaborResults}
      durationInFrames={CLIP_MRBEAST_CHILDLABOR_RESULTS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMrbeast850mViewers"
      component={ClipMrbeast850mViewers}
      durationInFrames={CLIP_MRBEAST_850M_VIEWERS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMrbeastOnlyfansStat"
      component={ClipMrbeastOnlyfansStat}
      durationInFrames={CLIP_MRBEAST_ONLYFANS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMrbeastDinoAiClone"
      component={ClipMrbeastDinoAiClone}
      durationInFrames={CLIP_MRBEAST_DINO + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMrbeastZuckColosseum"
      component={ClipMrbeastZuckColosseum}
      durationInFrames={CLIP_MRBEAST_ZUCK_COLOSSEUM + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKalanickPirateNavy"
      component={ClipKalanickPirateNavy}
      durationInFrames={CLIP_KALANICK_PIRATE_NAVY + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKalanickShoplifting"
      component={ClipKalanickShoplifting}
      durationInFrames={CLIP_KALANICK_SHOPLIFTING + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKalanickAnchorFundraise"
      component={ClipKalanickAnchorFundraise}
      durationInFrames={CLIP_KALANICK_ANCHOR_FUNDRAISE + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKalanickScaleCollapse"
      component={ClipKalanickScaleCollapse}
      durationInFrames={CLIP_KALANICK_SCALE_COLLAPSE + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKalanickBezosAmazons"
      component={ClipKalanickBezosAmazons}
      durationInFrames={CLIP_KALANICK_BEZOS_AMAZONS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKalanickFoodComputer"
      component={ClipKalanickFoodComputer}
      durationInFrames={CLIP_KALANICK_FOOD_COMPUTER + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipKalanickBreakupMetaphor"
      component={ClipKalanickBreakupMetaphor}
      durationInFrames={CLIP_KALANICK_BREAKUP_METAPHOR + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskChimps"
      component={ClipMuskChimps}
      durationInFrames={CLIP_MUSK_CHIMPS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskDoomAccept"
      component={ClipMuskDoomAccept}
      durationInFrames={CLIP_MUSK_DOOM_ACCEPT + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskHeatDeath"
      component={ClipMuskHeatDeath}
      durationInFrames={CLIP_MUSK_HEAT_DEATH + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskRocketRisk"
      component={ClipMuskRocketRisk}
      durationInFrames={CLIP_MUSK_ROCKET_RISK + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskAltmanBetrayal"
      component={ClipMuskAltmanBetrayal}
      durationInFrames={CLIP_MUSK_ALTMAN_BETRAYAL + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskRoadToHell"
      component={ClipMuskRoadToHell}
      durationInFrames={CLIP_MUSK_ROAD_TO_HELL + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanAuthoritarianism"
      component={ClipAltmanAuthoritarianism}
      durationInFrames={CLIP_ALTMAN_AUTHORITARIANISM + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanDeathStar"
      component={ClipAltmanDeathStar}
      durationInFrames={CLIP_ALTMAN_DEATH_STAR + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanGoogleSurvive"
      component={ClipAltmanGoogleSurvive}
      durationInFrames={CLIP_ALTMAN_GOOGLE_SURVIVE + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanTiktok"
      component={ClipAltmanTiktok}
      durationInFrames={CLIP_ALTMAN_TIKTOK + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanSingularity"
      component={ClipAltmanSingularity}
      durationInFrames={CLIP_ALTMAN_SINGULARITY + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanCannon"
      component={ClipAltmanCannon}
      durationInFrames={CLIP_ALTMAN_CANNON + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanMasa"
      component={ClipAltmanMasa}
      durationInFrames={CLIP_ALTMAN_MASA + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipJensenFryTextbooks"
      component={ClipJensenFryTextbooks}
      durationInFrames={CLIP_JENSEN_FRY_TEXTBOOKS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipJensenSegaYouGotIt"
      component={ClipJensenSegaYouGotIt}
      durationInFrames={CLIP_JENSEN_SEGA_YOU_GOT_IT + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipJensenFounderMode"
      component={ClipJensenFounderMode}
      durationInFrames={CLIP_JENSEN_FOUNDER_MODE + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipJensenAiBackwards"
      component={ClipJensenAiBackwards}
      durationInFrames={CLIP_JENSEN_AI_BACKWARDS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipJensenLongDivision"
      component={ClipJensenLongDivision}
      durationInFrames={CLIP_JENSEN_LONG_DIVISION + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipJensenBarelyKnow"
      component={ClipJensenBarelyKnow}
      durationInFrames={CLIP_JENSEN_BARELY_KNOW + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipJensenOvercomeToday"
      component={ClipJensenOvercomeToday}
      durationInFrames={CLIP_JENSEN_OVERCOME_TODAY + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBorisNeuronsInjection"
      component={ClipBorisNeuronsInjection}
      durationInFrames={CLIP_BORIS_NEURONS_INJECTION + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBorisDeleted80"
      component={ClipBorisDeleted80}
      durationInFrames={CLIP_BORIS_DELETED_80 + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBorisBirthStory"
      component={ClipBorisBirthStory}
      durationInFrames={CLIP_BORIS_BIRTH_STORY + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBorisBunRewrite"
      component={ClipBorisBunRewrite}
      durationInFrames={CLIP_BORIS_BUN_REWRITE + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBorisOpusDraws"
      component={ClipBorisOpusDraws}
      durationInFrames={CLIP_BORIS_OPUS_DRAWS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBorisTwoWeekTask"
      component={ClipBorisTwoWeekTask}
      durationInFrames={CLIP_BORIS_TWO_WEEK_TASK + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBorisAbstractionPolice"
      component={ClipBorisAbstractionPolice}
      durationInFrames={CLIP_BORIS_ABSTRACTION_POLICE + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltman3moTo7min"
      component={ClipAltman3moTo7min}
      durationInFrames={CLIP_ALTMAN_3MO_7MIN + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanBiggestSecret"
      component={ClipAltmanBiggestSecret}
      durationInFrames={CLIP_ALTMAN_BIGGEST_SECRET + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanAgi5045"
      component={ClipAltmanAgi5045}
      durationInFrames={CLIP_ALTMAN_AGI_5045 + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanHfRealdeal"
      component={ClipAltmanHfRealdeal}
      durationInFrames={CLIP_ALTMAN_HF_REALDEAL + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanTwitterHaters"
      component={ClipAltmanTwitterHaters}
      durationInFrames={CLIP_ALTMAN_TWITTER_HATERS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanTokenGrowth"
      component={ClipAltmanTokenGrowth}
      durationInFrames={CLIP_ALTMAN_TOKEN_GROWTH + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanMessageBottle"
      component={ClipAltmanMessageBottle}
      durationInFrames={CLIP_ALTMAN_MESSAGE_BOTTLE + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipThielAirlinesGoogle"
      component={ClipThielAirlinesGoogle}
      durationInFrames={CLIP_THIEL_AIRLINES_GOOGLE + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskFirstPrinciples"
      component={ClipMuskFirstPrinciples}
      durationInFrames={CLIP_MUSK_FIRST_PRINCIPLES + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanIdeaFormula"
      component={ClipAltmanIdeaFormula}
      durationInFrames={CLIP_ALTMAN_IDEA_FORMULA + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanBadIdeas"
      component={ClipAltmanBadIdeas}
      durationInFrames={CLIP_ALTMAN_BAD_IDEAS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanLoveUsers"
      component={ClipAltmanLoveUsers}
      durationInFrames={CLIP_ALTMAN_LOVE_USERS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanFanaticalPinterest"
      component={ClipAltmanFanaticalPinterest}
      durationInFrames={CLIP_ALTMAN_FANATICAL_PINTEREST + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMoskovitzSocialNetworkMyth"
      component={ClipMoskovitzSocialNetworkMyth}
      durationInFrames={CLIP_MOSKOVITZ_SOCIAL_NETWORK_MYTH + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMoskovitzMoreCommitted"
      component={ClipMoskovitzMoreCommitted}
      durationInFrames={CLIP_MOSKOVITZ_MORE_COMMITTED + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMoskovitzEquityMath"
      component={ClipMoskovitzEquityMath}
      durationInFrames={CLIP_MOSKOVITZ_EQUITY_MATH + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanWhyNowReframe"
      component={ClipAltmanWhyNowReframe}
      durationInFrames={CLIP_ALTMAN_WHY_NOW_REFRAME + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanWhyNowShockstat"
      component={ClipAltmanWhyNowShockstat}
      durationInFrames={CLIP_ALTMAN_WHY_NOW_SHOCKSTAT + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAltmanWhyNowQuestion"
      component={ClipAltmanWhyNowQuestion}
      durationInFrames={CLIP_ALTMAN_WHY_NOW_QUESTION + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipThielSmallMarketsReframe"
      component={ClipThielSmallMarketsReframe}
      durationInFrames={CLIP_THIEL_SMALL_MARKETS_REFRAME + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipThielSmallMarketsShockstat"
      component={ClipThielSmallMarketsShockstat}
      durationInFrames={CLIP_THIEL_SMALL_MARKETS_SHOCKSTAT + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipThielSmallMarketsQuestion"
      component={ClipThielSmallMarketsQuestion}
      durationInFrames={CLIP_THIEL_SMALL_MARKETS_QUESTION + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipThielPaypalDcfReframe"
      component={ClipThielPaypalDcfReframe}
      durationInFrames={CLIP_THIEL_PAYPAL_DCF_REFRAME + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipThielPaypalDcfShockstat"
      component={ClipThielPaypalDcfShockstat}
      durationInFrames={CLIP_THIEL_PAYPAL_DCF_SHOCKSTAT + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipThielPaypalDcfQuestion"
      component={ClipThielPaypalDcfQuestion}
      durationInFrames={CLIP_THIEL_PAYPAL_DCF_QUESTION + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipWaveformAppleOpenaiReframe"
      component={ClipWaveformAppleOpenaiReframe}
      durationInFrames={CLIP_WAVEFORM_APPLE_OPENAI_REFRAME + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipWaveformAppleOpenaiShockstat"
      component={ClipWaveformAppleOpenaiShockstat}
      durationInFrames={CLIP_WAVEFORM_APPLE_OPENAI_SHOCKSTAT + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipWaveformAppleOpenaiQuestion"
      component={ClipWaveformAppleOpenaiQuestion}
      durationInFrames={CLIP_WAVEFORM_APPLE_OPENAI_QUESTION + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipWaveformSelfInvestigationReframe"
      component={ClipWaveformSelfInvestigationReframe}
      durationInFrames={CLIP_WAVEFORM_SELF_INVESTIGATION_REFRAME + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipWaveformSelfInvestigationShockstat"
      component={ClipWaveformSelfInvestigationShockstat}
      durationInFrames={CLIP_WAVEFORM_SELF_INVESTIGATION_SHOCKSTAT + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipWaveformSelfInvestigationQuestion"
      component={ClipWaveformSelfInvestigationQuestion}
      durationInFrames={CLIP_WAVEFORM_SELF_INVESTIGATION_QUESTION + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipHardforkAiHitpieceReframe"
      component={ClipHardforkAiHitpieceReframe}
      durationInFrames={CLIP_HARDFORK_AI_HITPIECE_REFRAME + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipHardforkAiHitpieceShockstat"
      component={ClipHardforkAiHitpieceShockstat}
      durationInFrames={CLIP_HARDFORK_AI_HITPIECE_SHOCKSTAT + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipHardforkAiHitpieceQuestion"
      component={ClipHardforkAiHitpieceQuestion}
      durationInFrames={CLIP_HARDFORK_AI_HITPIECE_QUESTION + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBorisLoopsAbstraction"
      component={ClipBorisLoopsAbstraction}
      durationInFrames={CLIP_BORIS_LOOPS_ABSTRACTION + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBoris8xBottleneck"
      component={ClipBoris8xBottleneck}
      durationInFrames={CLIP_BORIS_8X_BOTTLENECK + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBorisScalingAgents"
      component={ClipBorisScalingAgents}
      durationInFrames={CLIP_BORIS_SCALING_AGENTS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBorisSubagents"
      component={ClipBorisSubagents}
      durationInFrames={CLIP_BORIS_SUBAGENTS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBorisDynamicWorkflows"
      component={ClipBorisDynamicWorkflows}
      durationInFrames={CLIP_BORIS_DYNAMIC_WORKFLOWS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBorisRoi"
      component={ClipBorisRoi}
      durationInFrames={CLIP_BORIS_ROI + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBorisEvalsVibes"
      component={ClipBorisEvalsVibes}
      durationInFrames={CLIP_BORIS_EVALS_VIBES + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipWangGoliathGoliath"
      component={ClipWangGoliathGoliath}
      durationInFrames={CLIP_WANG_GOLIATH_GOLIATH + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipWangCatsDigitalGod"
      component={ClipWangCatsDigitalGod}
      durationInFrames={CLIP_WANG_CATS_DIGITAL_GOD + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipWangVisionScarce"
      component={ClipWangVisionScarce}
      durationInFrames={CLIP_WANG_VISION_SCARCE + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipWang8xCheaperOpus"
      component={ClipWang8xCheaperOpus}
      durationInFrames={CLIP_WANG_8X_CHEAPER_OPUS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipWangTalentDensity"
      component={ClipWangTalentDensity}
      durationInFrames={CLIP_WANG_TALENT_DENSITY + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipWangOnceInCiv"
      component={ClipWangOnceInCiv}
      durationInFrames={CLIP_WANG_ONCE_IN_CIV + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipWangTrillionAgents"
      component={ClipWangTrillionAgents}
      durationInFrames={CLIP_WANG_TRILLION_AGENTS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipThielHollywoodPitch"
      component={ClipThielHollywoodPitch}
      durationInFrames={CLIP_THIEL_HOLLYWOOD_PITCH + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipThielAnnaKarenina"
      component={ClipThielAnnaKarenina}
      durationInFrames={CLIP_THIEL_ANNA_KARENINA + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipThielLastMover"
      component={ClipThielLastMover}
      durationInFrames={CLIP_THIEL_LAST_MOVER + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipThielPhysicistWright"
      component={ClipThielPhysicistWright}
      durationInFrames={CLIP_THIEL_PHYSICIST_WRIGHT + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipThielMovieStarStat"
      component={ClipThielMovieStarStat}
      durationInFrames={CLIP_THIEL_MOVIE_STAR_STAT + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipThielAlcatrazStory"
      component={ClipThielAlcatrazStory}
      durationInFrames={CLIP_THIEL_ALCATRAZ_STORY + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskAi5Years"
      component={ClipMuskAi5Years}
      durationInFrames={CLIP_MUSK_AI_5YEARS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskMoney2036"
      component={ClipMuskMoney2036}
      durationInFrames={CLIP_MUSK_MONEY_2036 + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskPdoom"
      component={ClipMuskPdoom}
      durationInFrames={CLIP_MUSK_PDOOM + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskStockfish"
      component={ClipMuskStockfish}
      durationInFrames={CLIP_MUSK_STOCKFISH + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskCivilWar"
      component={ClipMuskCivilWar}
      durationInFrames={CLIP_MUSK_CIVIL_WAR + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskAppleJobs"
      component={ClipMuskAppleJobs}
      durationInFrames={CLIP_MUSK_APPLE_JOBS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipMuskRobotBattles"
      component={ClipMuskRobotBattles}
      durationInFrames={CLIP_MUSK_ROBOT_BATTLES + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAnyboticsRobotDogs"
      component={ClipAnyboticsRobotDogs}
      durationInFrames={CLIP_ANYBOTICS_ROBOT_DOGS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="Clip1xHardTakeoff"
      component={Clip1xHardTakeoff}
      durationInFrames={CLIP_1X_HARD_TAKEOFF + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBdChinaNo"
      component={ClipBdChinaNo}
      durationInFrames={CLIP_BD_CHINA_NO + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAgilityDollarHour"
      component={ClipAgilityDollarHour}
      durationInFrames={CLIP_AGILITY_DOLLAR_HOUR + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipBdAtlasBattery"
      component={ClipBdAtlasBattery}
      durationInFrames={CLIP_BD_ATLAS_BATTERY + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipAgilityClanker"
      component={ClipAgilityClanker}
      durationInFrames={CLIP_AGILITY_CLANKER + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipGarrytanPersonalAgiThesis"
      component={ClipGarrytanPersonalAgiThesis}
      durationInFrames={CLIP_GARRYTAN_PERSONAL_AGI_THESIS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipGarrytan400xProductivity"
      component={ClipGarrytan400xProductivity}
      durationInFrames={CLIP_GARRYTAN_400X_PRODUCTIVITY + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipGarrytan2x100xClaude"
      component={ClipGarrytan2x100xClaude}
      durationInFrames={CLIP_GARRYTAN_2X_100X_CLAUDE + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipGarrytanHarryPotterMemory"
      component={ClipGarrytanHarryPotterMemory}
      durationInFrames={CLIP_GARRYTAN_HARRY_POTTER_MEMORY + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipGarrytanGarbageDumpSearch"
      component={ClipGarrytanGarbageDumpSearch}
      durationInFrames={CLIP_GARRYTAN_GARBAGE_DUMP_SEARCH + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipGarrytanLoomBelongedMill"
      component={ClipGarrytanLoomBelongedMill}
      durationInFrames={CLIP_GARRYTAN_LOOM_BELONGED_MILL + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipGarrytanFatherLaptopLibrary"
      component={ClipGarrytanFatherLaptopLibrary}
      durationInFrames={CLIP_GARRYTAN_FATHER_LAPTOP_LIBRARY + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipGarrytanMadeUpCloser"
      component={ClipGarrytanMadeUpCloser}
      durationInFrames={CLIP_GARRYTAN_MADE_UP_CLOSER + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLovableArrGrowth"
      component={ClipLovableArrGrowth}
      durationInFrames={CLIP_LOVABLE_ARR_GROWTH + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="CcTeamTwoMonths"
      component={ClipCcTeamTwoMonths}
      durationInFrames={CLIP_CC_TEAM_TWO_MONTHS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="CcTeam7080"
      component={ClipCcTeam7080}
      durationInFrames={CLIP_CC_TEAM_7080 + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="CcTeamTodoList"
      component={ClipCcTeamTodoList}
      durationInFrames={CLIP_CC_TEAM_TODO_LIST + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="CcTeamDontObsess"
      component={ClipCcTeamDontObsess}
      durationInFrames={CLIP_CC_TEAM_DONT_OBSESS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="CcTeamAquaCss"
      component={ClipCcTeamAquaCss}
      durationInFrames={CLIP_CC_TEAM_AQUA_CSS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="CcTeamPowerpoint"
      component={ClipCcTeamPowerpoint}
      durationInFrames={CLIP_CC_TEAM_POWERPOINT + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />

    <Composition
      id="ClipLovableFixedPie"
      component={ClipLovableFixedPie}
      durationInFrames={CLIP_LOVABLE_FIXED_PIE + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLovableDogPortraits"
      component={ClipLovableDogPortraits}
      durationInFrames={CLIP_LOVABLE_DOG_PORTRAITS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLovableXrealitySaved"
      component={ClipLovableXrealitySaved}
      durationInFrames={CLIP_LOVABLE_XREALITY_SAVED + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLovableQroup48h"
      component={ClipLovableQroup48h}
      durationInFrames={CLIP_LOVABLE_QROUP_48H + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="ClipLovable99PercentThesis"
      component={ClipLovable99PercentThesis}
      durationInFrames={CLIP_LOVABLE_99_PERCENT_THESIS + clipLaneOutroDurationInFrames(30, true)}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition id="ClipSteveJobsBusinessFolklore" component={ClipSteveJobsBusinessFolklore} durationInFrames={STEVE_JOBS_DURATIONS.business + clipLaneOutroDurationInFrames(30, true)} fps={30} width={1080} height={1920} />
    <Composition id="ClipSteveJobsMouse" component={ClipSteveJobsMouse} durationInFrames={STEVE_JOBS_DURATIONS.mouse + clipLaneOutroDurationInFrames(30, true)} fps={30} width={1080} height={1920} />
    <Composition id="ClipSteveJobsProcess" component={ClipSteveJobsProcess} durationInFrames={STEVE_JOBS_DURATIONS.process + clipLaneOutroDurationInFrames(30, true)} fps={30} width={1080} height={1920} />
    <Composition id="ClipSteveJobsAPlayers" component={ClipSteveJobsAPlayers} durationInFrames={STEVE_JOBS_DURATIONS.players + clipLaneOutroDurationInFrames(30, true)} fps={30} width={1080} height={1920} />
    <Composition id="ClipSteveJobsFeedback" component={ClipSteveJobsFeedback} durationInFrames={STEVE_JOBS_DURATIONS.feedback + clipLaneOutroDurationInFrames(30, true)} fps={30} width={1080} height={1920} />
    <Composition id="ClipSteveJobsMicrosoft" component={ClipSteveJobsMicrosoft} durationInFrames={STEVE_JOBS_DURATIONS.microsoft + clipLaneOutroDurationInFrames(30, true)} fps={30} width={1080} height={1920} />
    <Composition id="ClipSteveJobsArtists" component={ClipSteveJobsArtists} durationInFrames={STEVE_JOBS_DURATIONS.artists + clipLaneOutroDurationInFrames(30, true)} fps={30} width={1080} height={1920} />
    <Composition id="ClipSkydiveSamYourComputer" component={ClipSkydiveSamYourComputer} durationInFrames={SKYDIVE_DURATIONS.SamYourComputer + clipLaneOutroDurationInFrames(30, true)} fps={30} width={1080} height={1920} />
    <Composition id="ClipSkydiveTwoHours" component={ClipSkydiveTwoHours} durationInFrames={SKYDIVE_DURATIONS.TwoHours + clipLaneOutroDurationInFrames(30, true)} fps={30} width={1080} height={1920} />
    <Composition id="ClipSkydiveEntireScreen" component={ClipSkydiveEntireScreen} durationInFrames={SKYDIVE_DURATIONS.EntireScreen + clipLaneOutroDurationInFrames(30, true)} fps={30} width={1080} height={1920} />
    <Composition id="ClipSkydiveWeeksOfPain" component={ClipSkydiveWeeksOfPain} durationInFrames={SKYDIVE_DURATIONS.WeeksOfPain + clipLaneOutroDurationInFrames(30, true)} fps={30} width={1080} height={1920} />
    <Composition id="ClipSkydiveRipKeyboard" component={ClipSkydiveRipKeyboard} durationInFrames={SKYDIVE_DURATIONS.RipKeyboard + clipLaneOutroDurationInFrames(30, true)} fps={30} width={1080} height={1920} />
    <Composition id="ClipSkydiveNeverUsedIllustrator" component={ClipSkydiveNeverUsedIllustrator} durationInFrames={SKYDIVE_DURATIONS.NeverUsedIllustrator + clipLaneOutroDurationInFrames(30, true)} fps={30} width={1080} height={1920} />
    <Composition id="ClipSkydiveLostForever" component={ClipSkydiveLostForever} durationInFrames={SKYDIVE_DURATIONS.LostForever + clipLaneOutroDurationInFrames(30, true)} fps={30} width={1080} height={1920} />
    <Composition
      id="WaddleBlueprint"
      component={WaddleBlueprint}
      durationInFrames={WADDLE_DURATION}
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
    {/* Landscape (16:9) — first exception to this repo's "portrait
        always" default, a friend's product-demo assignment deliverable. */}
    <Composition
      id="OrbitshiftExplainer"
      component={OrbitshiftExplainerBlueprint}
      durationInFrames={ORBITSHIFT_EXPLAINER_DURATION}
      fps={ORBITSHIFT_EXPLAINER_FPS}
      width={1920}
      height={1080}
    />
    {GALLERY_ITEMS.map(({ id, Component, width, height, duration }) => (
      <Composition key={id} id={id} component={Component} durationInFrames={duration} fps={30} width={width} height={height} />
    ))}
  </>
));
