export const dashboardData = {
  "meta": {
    "title": "Bumble Premium Health Operating Dashboard",
    "dataNotes": "Marketing/Product/Finance datasets do not share user IDs; the dashboard connects them analytically through funnel stages and segment patterns.",
    "recommendation": "Restore a guided profile-completion gate and trigger Date Prompt after weak early-message signals, while shifting Tier 2/3 acquisition toward female supply. Target: profile completion 65% and conversation depth 25% within 60 days.",
    "guardrails": "Keep first-week match rate >=55%, ARPU >$25, and monthly churn <5%."
  },
  "nsm": {
    "label": "Premium revenue run-rate",
    "period": "Nov 2024",
    "value": 2244.9,
    "prior": 2422.57,
    "deltaPct": -7.3,
    "subscribers": 81,
    "subscribersDeltaPct": -10.0,
    "healthyPremium": 65,
    "healthyPremiumPrior": 63
  },
  "execKpis": [
    {
      "id": "match_rate",
      "label": "First-week match rate",
      "owner": "Marketing",
      "period": "Dec 2024",
      "value": 67.5,
      "prior": 70.9,
      "unit": "%",
      "delta": -3.4,
      "status": "Green",
      "benchmark": "Green >=55%",
      "note": "Match rate remains healthy, but it is slipping month over month and depends heavily on profile completion."
    },
    {
      "id": "profile_completion",
      "label": "Profile completion",
      "owner": "Marketing",
      "period": "Dec 2024",
      "value": 33.8,
      "prior": 39.9,
      "unit": "%",
      "delta": -6.1,
      "status": "Red",
      "benchmark": "Green >=65%",
      "note": "Red: completion fell below 50%; incomplete profiles get materially fewer matches and weaker retention."
    },
    {
      "id": "conversation_depth",
      "label": "Conversation depth 5+",
      "owner": "Product",
      "period": "Nov 2024",
      "value": 13.7,
      "prior": 20.6,
      "unit": "%",
      "delta": -6.9,
      "status": "Red",
      "benchmark": "Green >=25%",
      "note": "Red: depth dropped below 15%, with Spotlight and incomplete-profile matches dragging quality."
    },
    {
      "id": "churn_rate",
      "label": "Monthly subscriber churn",
      "owner": "Finance",
      "period": "Nov 2024",
      "value": 3.7,
      "prior": 10.0,
      "unit": "%",
      "delta": -6.3,
      "status": "Green",
      "benchmark": "Green <5%",
      "note": "Green this month, but churn is highly concentrated in trial and Tier 2/3 male cohorts."
    },
    {
      "id": "arpu",
      "label": "ARPU",
      "owner": "Finance",
      "period": "Nov 2024",
      "value": 27.71,
      "prior": 26.92,
      "unit": "$",
      "delta": 0.8,
      "status": "Green",
      "benchmark": "Green >$25",
      "note": "Green, helped by IAP mix; subscriber count and total revenue are still down."
    },
    {
      "id": "d30_retention",
      "label": "D30 retention",
      "owner": "Marketing/Product",
      "period": "Dec 2024",
      "value": 16.2,
      "prior": 24.3,
      "unit": "%",
      "delta": -8.1,
      "status": "Red",
      "benchmark": "Green >=30%",
      "note": "Red: D30 retention is below 20%, consistent with low conversation depth and low profile completion."
    }
  ],
  "trends": {
    "marketingMonthly": [
      {
        "month": "2024-07",
        "signups": 166,
        "profile": 68.1,
        "match": 86.1,
        "convStart": 77.1,
        "d30": 29.5,
        "premium": 12.7
      },
      {
        "month": "2024-08",
        "signups": 161,
        "profile": 75.8,
        "match": 88.2,
        "convStart": 75.8,
        "d30": 28.0,
        "premium": 11.8
      },
      {
        "month": "2024-09",
        "signups": 163,
        "profile": 69.9,
        "match": 85.9,
        "convStart": 72.4,
        "d30": 25.2,
        "premium": 12.3
      },
      {
        "month": "2024-10",
        "signups": 202,
        "profile": 33.2,
        "match": 69.3,
        "convStart": 62.4,
        "d30": 17.8,
        "premium": 11.4
      },
      {
        "month": "2024-11",
        "signups": 148,
        "profile": 39.9,
        "match": 70.9,
        "convStart": 61.5,
        "d30": 24.3,
        "premium": 13.5
      },
      {
        "month": "2024-12",
        "signups": 160,
        "profile": 33.8,
        "match": 67.5,
        "convStart": 56.9,
        "d30": 16.2,
        "premium": 12.5
      }
    ],
    "productMonthly": [
      {
        "month": "2024-06",
        "matches": 129,
        "firstMessage": 58.1,
        "reply": 25.6,
        "depth": 16.3,
        "avgMessages": 1.93,
        "retentionAny": 53.5
      },
      {
        "month": "2024-07",
        "matches": 150,
        "firstMessage": 53.3,
        "reply": 24.7,
        "depth": 17.3,
        "avgMessages": 2.11,
        "retentionAny": 51.3
      },
      {
        "month": "2024-08",
        "matches": 153,
        "firstMessage": 55.6,
        "reply": 22.9,
        "depth": 16.3,
        "avgMessages": 2.04,
        "retentionAny": 47.7
      },
      {
        "month": "2024-09",
        "matches": 168,
        "firstMessage": 52.4,
        "reply": 26.2,
        "depth": 17.3,
        "avgMessages": 2.02,
        "retentionAny": 53.6
      },
      {
        "month": "2024-10",
        "matches": 189,
        "firstMessage": 57.1,
        "reply": 26.5,
        "depth": 20.6,
        "avgMessages": 2.46,
        "retentionAny": 51.3
      },
      {
        "month": "2024-11",
        "matches": 211,
        "firstMessage": 53.6,
        "reply": 20.4,
        "depth": 13.7,
        "avgMessages": 1.69,
        "retentionAny": 46.4
      }
    ],
    "financeMonthly": [
      {
        "month": "2024-05",
        "subscribers": 130,
        "revenue": 3454.21,
        "subscriptionRevenue": 2977.0,
        "iapRevenue": 477.21,
        "arpu": 26.57,
        "churn": 9.2,
        "healthyPremium": 103,
        "lowEngagement": 18.5
      },
      {
        "month": "2024-06",
        "subscribers": 118,
        "revenue": 3124.62,
        "subscriptionRevenue": 2721.0,
        "iapRevenue": 403.62,
        "arpu": 26.48,
        "churn": 6.8,
        "healthyPremium": 92,
        "lowEngagement": 16.9
      },
      {
        "month": "2024-07",
        "subscribers": 110,
        "revenue": 2919.83,
        "subscriptionRevenue": 2559.0,
        "iapRevenue": 360.83,
        "arpu": 26.54,
        "churn": 8.2,
        "healthyPremium": 84,
        "lowEngagement": 18.2
      },
      {
        "month": "2024-08",
        "subscribers": 101,
        "revenue": 2699.84,
        "subscriptionRevenue": 2354.0,
        "iapRevenue": 345.84,
        "arpu": 26.73,
        "churn": 4.0,
        "healthyPremium": 79,
        "lowEngagement": 17.8
      },
      {
        "month": "2024-09",
        "subscribers": 97,
        "revenue": 2637.26,
        "subscriptionRevenue": 2286.0,
        "iapRevenue": 351.26,
        "arpu": 27.19,
        "churn": 7.2,
        "healthyPremium": 73,
        "lowEngagement": 18.6
      },
      {
        "month": "2024-10",
        "subscribers": 90,
        "revenue": 2422.57,
        "subscriptionRevenue": 2115.0,
        "iapRevenue": 307.57,
        "arpu": 26.92,
        "churn": 10.0,
        "healthyPremium": 63,
        "lowEngagement": 25.6
      },
      {
        "month": "2024-11",
        "subscribers": 81,
        "revenue": 2244.9,
        "subscriptionRevenue": 1923.0,
        "iapRevenue": 321.9,
        "arpu": 27.71,
        "churn": 3.7,
        "healthyPremium": 65,
        "lowEngagement": 17.3
      }
    ],
    "marketingWeekly": [
      {
        "week": "2024-W27",
        "signups": 41,
        "profile": 70.7,
        "match": 90.2,
        "d30": 34.1,
        "premium": 14.6
      },
      {
        "week": "2024-W28",
        "signups": 37,
        "profile": 73.0,
        "match": 86.5,
        "d30": 29.7,
        "premium": 8.1
      },
      {
        "week": "2024-W29",
        "signups": 30,
        "profile": 70.0,
        "match": 83.3,
        "d30": 26.7,
        "premium": 26.7
      },
      {
        "week": "2024-W30",
        "signups": 38,
        "profile": 63.2,
        "match": 92.1,
        "d30": 31.6,
        "premium": 5.3
      },
      {
        "week": "2024-W31",
        "signups": 42,
        "profile": 71.4,
        "match": 83.3,
        "d30": 19.0,
        "premium": 11.9
      },
      {
        "week": "2024-W32",
        "signups": 45,
        "profile": 82.2,
        "match": 95.6,
        "d30": 31.1,
        "premium": 13.3
      },
      {
        "week": "2024-W33",
        "signups": 32,
        "profile": 65.6,
        "match": 84.4,
        "d30": 28.1,
        "premium": 12.5
      },
      {
        "week": "2024-W34",
        "signups": 24,
        "profile": 87.5,
        "match": 100.0,
        "d30": 41.7,
        "premium": 16.7
      },
      {
        "week": "2024-W35",
        "signups": 44,
        "profile": 61.4,
        "match": 70.5,
        "d30": 20.5,
        "premium": 6.8
      },
      {
        "week": "2024-W36",
        "signups": 36,
        "profile": 66.7,
        "match": 83.3,
        "d30": 33.3,
        "premium": 11.1
      },
      {
        "week": "2024-W37",
        "signups": 42,
        "profile": 69.0,
        "match": 83.3,
        "d30": 21.4,
        "premium": 14.3
      },
      {
        "week": "2024-W38",
        "signups": 32,
        "profile": 78.1,
        "match": 87.5,
        "d30": 31.2,
        "premium": 12.5
      },
      {
        "week": "2024-W39",
        "signups": 44,
        "profile": 70.5,
        "match": 90.9,
        "d30": 20.5,
        "premium": 9.1
      },
      {
        "week": "2024-W40",
        "signups": 44,
        "profile": 43.2,
        "match": 68.2,
        "d30": 25.0,
        "premium": 13.6
      },
      {
        "week": "2024-W41",
        "signups": 44,
        "profile": 40.9,
        "match": 70.5,
        "d30": 15.9,
        "premium": 9.1
      },
      {
        "week": "2024-W42",
        "signups": 43,
        "profile": 25.6,
        "match": 67.4,
        "d30": 16.3,
        "premium": 9.3
      },
      {
        "week": "2024-W43",
        "signups": 48,
        "profile": 27.1,
        "match": 72.9,
        "d30": 14.6,
        "premium": 18.8
      },
      {
        "week": "2024-W44",
        "signups": 35,
        "profile": 31.4,
        "match": 62.9,
        "d30": 14.3,
        "premium": 2.9
      },
      {
        "week": "2024-W45",
        "signups": 39,
        "profile": 46.2,
        "match": 76.9,
        "d30": 30.8,
        "premium": 7.7
      },
      {
        "week": "2024-W46",
        "signups": 35,
        "profile": 40.0,
        "match": 74.3,
        "d30": 34.3,
        "premium": 20.0
      },
      {
        "week": "2024-W47",
        "signups": 28,
        "profile": 39.3,
        "match": 78.6,
        "d30": 21.4,
        "premium": 10.7
      },
      {
        "week": "2024-W48",
        "signups": 50,
        "profile": 34.0,
        "match": 56.0,
        "d30": 12.0,
        "premium": 16.0
      },
      {
        "week": "2024-W49",
        "signups": 32,
        "profile": 34.4,
        "match": 75.0,
        "d30": 9.4,
        "premium": 21.9
      },
      {
        "week": "2024-W50",
        "signups": 48,
        "profile": 35.4,
        "match": 62.5,
        "d30": 18.8,
        "premium": 2.1
      },
      {
        "week": "2024-W51",
        "signups": 39,
        "profile": 33.3,
        "match": 74.4,
        "d30": 17.9,
        "premium": 15.4
      },
      {
        "week": "2024-W52",
        "signups": 28,
        "profile": 35.7,
        "match": 71.4,
        "d30": 21.4,
        "premium": 17.9
      }
    ],
    "productWeekly": [
      {
        "week": "2024-W22",
        "matches": 8,
        "depth": 25.0,
        "reply": 37.5,
        "firstMessage": 62.5,
        "avgMessages": 3.12
      },
      {
        "week": "2024-W23",
        "matches": 33,
        "depth": 15.2,
        "reply": 21.2,
        "firstMessage": 48.5,
        "avgMessages": 1.64
      },
      {
        "week": "2024-W24",
        "matches": 34,
        "depth": 23.5,
        "reply": 32.4,
        "firstMessage": 73.5,
        "avgMessages": 2.53
      },
      {
        "week": "2024-W25",
        "matches": 29,
        "depth": 13.8,
        "reply": 31.0,
        "firstMessage": 55.2,
        "avgMessages": 2.0
      },
      {
        "week": "2024-W26",
        "matches": 25,
        "depth": 8.0,
        "reply": 12.0,
        "firstMessage": 52.0,
        "avgMessages": 1.04
      },
      {
        "week": "2024-W27",
        "matches": 33,
        "depth": 12.1,
        "reply": 18.2,
        "firstMessage": 39.4,
        "avgMessages": 1.45
      },
      {
        "week": "2024-W28",
        "matches": 30,
        "depth": 16.7,
        "reply": 26.7,
        "firstMessage": 56.7,
        "avgMessages": 1.9
      },
      {
        "week": "2024-W29",
        "matches": 45,
        "depth": 20.0,
        "reply": 28.9,
        "firstMessage": 62.2,
        "avgMessages": 2.42
      },
      {
        "week": "2024-W30",
        "matches": 42,
        "depth": 19.0,
        "reply": 23.8,
        "firstMessage": 52.4,
        "avgMessages": 2.43
      },
      {
        "week": "2024-W31",
        "matches": 26,
        "depth": 7.7,
        "reply": 11.5,
        "firstMessage": 42.3,
        "avgMessages": 1.31
      },
      {
        "week": "2024-W32",
        "matches": 32,
        "depth": 21.9,
        "reply": 34.4,
        "firstMessage": 65.6,
        "avgMessages": 2.91
      },
      {
        "week": "2024-W33",
        "matches": 32,
        "depth": 12.5,
        "reply": 18.8,
        "firstMessage": 43.8,
        "avgMessages": 1.5
      },
      {
        "week": "2024-W34",
        "matches": 42,
        "depth": 16.7,
        "reply": 23.8,
        "firstMessage": 59.5,
        "avgMessages": 1.79
      },
      {
        "week": "2024-W35",
        "matches": 27,
        "depth": 18.5,
        "reply": 18.5,
        "firstMessage": 55.6,
        "avgMessages": 2.33
      },
      {
        "week": "2024-W36",
        "matches": 43,
        "depth": 14.0,
        "reply": 23.3,
        "firstMessage": 62.8,
        "avgMessages": 1.79
      },
      {
        "week": "2024-W37",
        "matches": 41,
        "depth": 17.1,
        "reply": 31.7,
        "firstMessage": 46.3,
        "avgMessages": 1.95
      },
      {
        "week": "2024-W38",
        "matches": 44,
        "depth": 22.7,
        "reply": 29.5,
        "firstMessage": 50.0,
        "avgMessages": 2.39
      },
      {
        "week": "2024-W39",
        "matches": 34,
        "depth": 17.6,
        "reply": 23.5,
        "firstMessage": 55.9,
        "avgMessages": 2.24
      },
      {
        "week": "2024-W40",
        "matches": 41,
        "depth": 19.5,
        "reply": 26.8,
        "firstMessage": 65.9,
        "avgMessages": 2.56
      },
      {
        "week": "2024-W41",
        "matches": 45,
        "depth": 24.4,
        "reply": 33.3,
        "firstMessage": 62.2,
        "avgMessages": 2.6
      },
      {
        "week": "2024-W42",
        "matches": 45,
        "depth": 17.8,
        "reply": 20.0,
        "firstMessage": 51.1,
        "avgMessages": 2.42
      },
      {
        "week": "2024-W43",
        "matches": 52,
        "depth": 21.2,
        "reply": 26.9,
        "firstMessage": 53.8,
        "avgMessages": 2.42
      },
      {
        "week": "2024-W44",
        "matches": 19,
        "depth": 21.1,
        "reply": 31.6,
        "firstMessage": 47.4,
        "avgMessages": 2.05
      },
      {
        "week": "2024-W45",
        "matches": 40,
        "depth": 17.5,
        "reply": 27.5,
        "firstMessage": 55.0,
        "avgMessages": 1.82
      },
      {
        "week": "2024-W46",
        "matches": 69,
        "depth": 7.2,
        "reply": 14.5,
        "firstMessage": 50.7,
        "avgMessages": 1.22
      },
      {
        "week": "2024-W47",
        "matches": 56,
        "depth": 12.5,
        "reply": 16.1,
        "firstMessage": 51.8,
        "avgMessages": 1.77
      },
      {
        "week": "2024-W48",
        "matches": 33,
        "depth": 21.2,
        "reply": 24.2,
        "firstMessage": 60.6,
        "avgMessages": 2.12
      }
    ]
  },
  "segments": {
    "marketingCityGender": [
      {
        "city": "metro",
        "gender": "F",
        "n": 199,
        "profile": 59.3,
        "match": 88.4,
        "conv": 79.4,
        "d30": 23.1,
        "premium": 11.6,
        "female": 100.0
      },
      {
        "city": "metro",
        "gender": "M",
        "n": 259,
        "profile": 50.6,
        "match": 88.4,
        "conv": 76.8,
        "d30": 25.1,
        "premium": 11.2,
        "female": 0.0
      },
      {
        "city": "tier2",
        "gender": "F",
        "n": 98,
        "profile": 56.1,
        "match": 91.8,
        "conv": 76.5,
        "d30": 37.8,
        "premium": 5.1,
        "female": 100.0
      },
      {
        "city": "tier2",
        "gender": "M",
        "n": 245,
        "profile": 49.0,
        "match": 60.4,
        "conv": 53.5,
        "d30": 18.4,
        "premium": 20.4,
        "female": 0.0
      },
      {
        "city": "tier3",
        "gender": "F",
        "n": 43,
        "profile": 51.2,
        "match": 83.7,
        "conv": 67.4,
        "d30": 18.6,
        "premium": 11.6,
        "female": 100.0
      },
      {
        "city": "tier3",
        "gender": "M",
        "n": 156,
        "profile": 53.2,
        "match": 63.5,
        "conv": 53.8,
        "d30": 20.5,
        "premium": 7.1,
        "female": 0.0
      }
    ],
    "marketingChannel": [
      {
        "channel": "referral",
        "n": 100,
        "profile": 51.0,
        "match": 80.0,
        "conv": 70.0,
        "d30": 20.0,
        "premium": 15.0,
        "female": 36.0
      },
      {
        "channel": "influencer",
        "n": 175,
        "profile": 49.1,
        "match": 70.3,
        "conv": 61.7,
        "d30": 20.6,
        "premium": 14.3,
        "female": 30.9
      },
      {
        "channel": "organic",
        "n": 248,
        "profile": 56.0,
        "match": 81.0,
        "conv": 68.1,
        "d30": 25.8,
        "premium": 14.1,
        "female": 37.1
      },
      {
        "channel": "paid_social",
        "n": 282,
        "profile": 53.2,
        "match": 79.1,
        "conv": 70.9,
        "d30": 20.6,
        "premium": 11.7,
        "female": 30.1
      },
      {
        "channel": "app_store_search",
        "n": 195,
        "profile": 52.8,
        "match": 77.4,
        "conv": 66.2,
        "d30": 28.2,
        "premium": 7.7,
        "female": 37.4
      }
    ],
    "marketingProfileEffect": [
      {
        "profileComplete": "Y",
        "n": 529,
        "profile": 100.0,
        "match": 98.3,
        "conv": 85.4,
        "d30": 29.7,
        "premium": 12.1,
        "female": 36.9
      },
      {
        "profileComplete": "N",
        "n": 471,
        "profile": 0.0,
        "match": 54.8,
        "conv": 47.6,
        "d30": 16.1,
        "premium": 12.5,
        "female": 30.8
      }
    ],
    "productSource": [
      {
        "source": "superswipe",
        "n": 109,
        "first_msg": 56.9,
        "reply": 28.4,
        "depth": 25.7,
        "avg_msgs": 2.72,
        "ret_any": 50.5,
        "date_prompt": 0.0
      },
      {
        "source": "normal_swipe",
        "n": 666,
        "first_msg": 55.4,
        "reply": 23.6,
        "depth": 18.9,
        "avg_msgs": 2.23,
        "ret_any": 51.5,
        "date_prompt": 1.1
      },
      {
        "source": "spotlight",
        "n": 225,
        "first_msg": 52.4,
        "reply": 24.0,
        "depth": 6.7,
        "avg_msgs": 1.14,
        "ret_any": 47.1,
        "date_prompt": 0.0
      }
    ],
    "productPrompt": [
      {
        "datePromptUsed": "N",
        "n": 993,
        "first_msg": 54.6,
        "reply": 23.7,
        "depth": 16.3,
        "avg_msgs": 1.98,
        "ret_any": 50.2,
        "date_prompt": 0.0
      },
      {
        "datePromptUsed": "Y",
        "n": 7,
        "first_msg": 100.0,
        "reply": 100.0,
        "depth": 100.0,
        "avg_msgs": 10.86,
        "ret_any": 85.7,
        "date_prompt": 100.0
      }
    ],
    "productProfileCombo": [
      {
        "userAProfile": "Y",
        "userBProfile": "Y",
        "n": 252,
        "first_msg": 64.7,
        "reply": 34.9,
        "depth": 27.0,
        "avg_msgs": 3.51,
        "ret_any": 58.7,
        "date_prompt": 0.4
      },
      {
        "userAProfile": "N",
        "userBProfile": "Y",
        "n": 213,
        "first_msg": 45.1,
        "reply": 26.8,
        "depth": 18.3,
        "avg_msgs": 1.74,
        "ret_any": 50.7,
        "date_prompt": 0.5
      },
      {
        "userAProfile": "Y",
        "userBProfile": "N",
        "n": 306,
        "first_msg": 61.8,
        "reply": 20.9,
        "depth": 13.7,
        "avg_msgs": 1.72,
        "ret_any": 46.1,
        "date_prompt": 1.3
      },
      {
        "userAProfile": "N",
        "userBProfile": "N",
        "n": 229,
        "first_msg": 44.1,
        "reply": 14.4,
        "depth": 8.7,
        "avg_msgs": 1.12,
        "ret_any": 46.7,
        "date_prompt": 0.4
      }
    ],
    "financeEngagement": [
      {
        "engagement": "low",
        "n": 137,
        "churn": 15.3,
        "downgrade": 5.1,
        "arpu": 42.72,
        "rev": 3759.19,
        "low_eng": 100.0,
        "avg_convs": 0.0,
        "avg_dates": 0.0
      },
      {
        "engagement": "medium",
        "n": 428,
        "churn": 5.4,
        "downgrade": 0.0,
        "arpu": 93.82,
        "rev": 11352.82,
        "low_eng": 0.0,
        "avg_convs": 1.4,
        "avg_dates": 0.14
      },
      {
        "engagement": "high",
        "n": 162,
        "churn": 4.9,
        "downgrade": 0.0,
        "arpu": 54.89,
        "rev": 4391.22,
        "low_eng": 0.0,
        "avg_convs": 3.52,
        "avg_dates": 0.2
      }
    ],
    "financeCityGender": [
      {
        "city": "tier3",
        "gender": "M",
        "n": 55,
        "churn": 21.8,
        "downgrade": 1.8,
        "arpu": 91.82,
        "rev": 1469.16,
        "low_eng": 27.3,
        "avg_convs": 0.85,
        "avg_dates": 0.09
      },
      {
        "city": "tier2",
        "gender": "M",
        "n": 108,
        "churn": 10.2,
        "downgrade": 0.9,
        "arpu": 139.13,
        "rev": 2921.77,
        "low_eng": 39.8,
        "avg_convs": 0.79,
        "avg_dates": 0.1
      },
      {
        "city": "metro",
        "gender": "M",
        "n": 211,
        "churn": 9.0,
        "downgrade": 0.9,
        "arpu": 142.47,
        "rev": 5271.36,
        "low_eng": 13.7,
        "avg_convs": 1.63,
        "avg_dates": 0.13
      },
      {
        "city": "metro",
        "gender": "F",
        "n": 153,
        "churn": 3.3,
        "downgrade": 1.3,
        "arpu": 176.39,
        "rev": 4233.32,
        "low_eng": 13.7,
        "avg_convs": 2.04,
        "avg_dates": 0.13
      },
      {
        "city": "tier3",
        "gender": "F",
        "n": 79,
        "churn": 2.5,
        "downgrade": 1.3,
        "arpu": 160.58,
        "rev": 2087.5,
        "low_eng": 15.2,
        "avg_convs": 1.89,
        "avg_dates": 0.16
      },
      {
        "city": "tier2",
        "gender": "F",
        "n": 121,
        "churn": 2.5,
        "downgrade": 0.0,
        "arpu": 185.27,
        "rev": 3520.12,
        "low_eng": 14.0,
        "avg_convs": 1.93,
        "avg_dates": 0.12
      }
    ],
    "financeTrial": [
      {
        "trialUsed": "N",
        "n": 525,
        "churn": 4.6,
        "downgrade": 1.0,
        "arpu": 171.5,
        "rev": 14234.55,
        "low_eng": 17.3,
        "avg_convs": 1.62,
        "avg_dates": 0.13
      },
      {
        "trialUsed": "Y",
        "n": 202,
        "churn": 13.9,
        "downgrade": 1.0,
        "arpu": 112.1,
        "rev": 5268.68,
        "low_eng": 22.8,
        "avg_convs": 1.59,
        "avg_dates": 0.1
      }
    ]
  },
  "drilldown": [
    {
      "stage": "Finance signal",
      "headline": "Premium revenue down 7.3% MoM",
      "detail": "Subscriber count fell -10.0% in Nov while revenue fell -7.3%. Tier 2/3 male churn is 14.1% vs 2.5% for Tier 2/3 female subscribers."
    },
    {
      "stage": "Marketing root",
      "headline": "Tier 2/3 male users face weaker match outcomes",
      "detail": "Tier 2 male match rate is 60.4% and Tier 3 male match rate is 63.5%, far below Tier 2 female 91.8% and Tier 3 female 83.7%; female supply share is low in these cohorts."
    },
    {
      "stage": "Product mechanism",
      "headline": "Low profile completeness suppresses conversation depth",
      "detail": "Both-complete matches reach 27.0% depth, while both-incomplete matches reach only 8.7%. Spotlight depth is especially weak at 6.7%."
    },
    {
      "stage": "Intervention",
      "headline": "Fix activation quality before pushing more premium",
      "detail": "Profile gate + Date Prompt nudge + Tier 2/3 female acquisition is the most testable, cross-functional intervention. Measure depth, D30 retention, trial churn and ARPU."
    }
  ],
  "metricTree": {
    "root": "Premium revenue run-rate",
    "branches": [
      {
        "name": "Subscriber base",
        "children": [
          "New premium conversions",
          "Trial-to-paid conversion",
          "Churn / retained subscribers"
        ]
      },
      {
        "name": "Acquisition quality",
        "children": [
          "Profile completion",
          "First-week match rate",
          "D30 retention"
        ]
      },
      {
        "name": "Product quality",
        "children": [
          "First message sent",
          "Reply received",
          "Conversation depth 5+",
          "Date Prompt usage"
        ]
      },
      {
        "name": "Monetization quality",
        "children": [
          "ARPU",
          "IAP mix",
          "Downgrade rate",
          "Low-engagement churn"
        ]
      }
    ]
  }
};
