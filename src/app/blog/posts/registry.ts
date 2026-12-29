import type { ComponentType } from "react";
import type { BlogPost } from "@/lib/blog";
import WhyGbpNotPubliclyVisiblePost from "@/app/blog/posts/WhyGbpNotPubliclyVisiblePost";
import OnPageWebsiteSeoSemanticHtmlSchemaPost from "@/app/blog/posts/OnPageWebsiteSeoSemanticHtmlSchemaPost";
import RecoverRemovedLostClosedGbpPost from "@/app/blog/posts/RecoverRemovedLostClosedGbpPost";
import RecoverSuspendedGoogleAccountGbpAccessPost from "@/app/blog/posts/RecoverSuspendedGoogleAccountGbpAccessPost";
import GoogleSearchConsoleAuditCtrIndexationPost from "@/app/blog/posts/GoogleSearchConsoleAuditCtrIndexationPost";
import GoogleReviewManagementResponseWorkflowPost from "@/app/blog/posts/GoogleReviewManagementResponseWorkflowPost";
import CoreWebVitalsBusinessGuidePost from "@/app/blog/posts/CoreWebVitalsBusinessGuidePost";
import KolkataLocalSeoChecklistClinicsCoachingMoversPost from "@/app/blog/posts/KolkataLocalSeoChecklistClinicsCoachingMoversPost";
import FixSuspendedGbpIndiaPost from "@/app/blog/posts/FixSuspendedGbpIndiaPost";
import WebsiteDevelopmentPriceComparisonIndiaPost from "@/app/blog/posts/WebsiteDevelopmentPriceComparisonIndiaPost";
import AiSearchOptimizationGeoVsAeoVsSeoPost from "@/app/blog/posts/AiSearchOptimizationGeoVsAeoVsSeoPost";
import LocalSeoStrategyIndiaPost from "@/app/blog/posts/LocalSeoStrategyIndiaPost";
import GoogleMapsSeoStorefrontVsSabPost from "@/app/blog/posts/GoogleMapsSeoStorefrontVsSabPost";
import GbpOptimizationChecklistPost from "@/app/blog/posts/GbpOptimizationChecklistPost";
import KolkataGbpNoCallsPost from "@/app/blog/posts/KolkataGbpNoCallsPost";

export const blogPostRegistry: Record<string, ComponentType<{ post: BlogPost }>> = {
  "why-google-business-profile-not-publicly-visible": WhyGbpNotPubliclyVisiblePost,
  "on-page-website-seo-semantic-html-schema": OnPageWebsiteSeoSemanticHtmlSchemaPost,
  "recover-removed-lost-permanently-closed-gbp": RecoverRemovedLostClosedGbpPost,
  "recover-suspended-google-account-gbp-access":
    RecoverSuspendedGoogleAccountGbpAccessPost,
  "google-search-console-audit-ctr-indexation":
    GoogleSearchConsoleAuditCtrIndexationPost,
  "google-review-management-response-workflow":
    GoogleReviewManagementResponseWorkflowPost,
  "core-web-vitals-lcp-inp-cls-business-guide": CoreWebVitalsBusinessGuidePost,
  "kolkata-local-seo-checklist-clinics-coaching-movers":
    KolkataLocalSeoChecklistClinicsCoachingMoversPost,
  "fix-suspended-google-business-profile-india": FixSuspendedGbpIndiaPost,
  "website-development-price-comparison-india":
    WebsiteDevelopmentPriceComparisonIndiaPost,
  "ai-search-optimization-geo-vs-aeo-vs-seo":
    AiSearchOptimizationGeoVsAeoVsSeoPost,
  "local-seo-strategy-kolkata-indian-businesses": LocalSeoStrategyIndiaPost,
  "google-maps-seo-service-area-businesses": GoogleMapsSeoStorefrontVsSabPost,
  "google-business-profile-optimization-checklist":
    GbpOptimizationChecklistPost,
  "why-your-google-business-profile-isnt-getting-calls-in-kolkata":
    KolkataGbpNoCallsPost,
};
