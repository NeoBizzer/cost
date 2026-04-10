// ============================================================
// pages/[username].js — Public profile page
// ============================================================
import { NextSeo } from "next-seo";
import ProfileCard from "../components/ProfileCard";
import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export default function PublicProfile({ profile, error }) {
  if (error || !profile) {
    return (
      <>
        <NextSeo title="Profile not found — BioLink" noindex />
        <div className="min-h-screen bg-void flex items-center justify-center">
          <div className="text-center">
            <div className="text-6xl mb-4">🌙</div>
            <h1 className="font-display text-2xl font-bold text-white mb-2">Profile not found</h1>
            <p className="text-white/40 mb-6">This user doesn&apos;t exist or has been deactivated.</p>
            <a href="/" className="btn-primary inline-flex items-center gap-2 text-sm">
              Create your own
            </a>
          </div>
        </div>
      </>
    );
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com";
  const pageTitle = profile.seoTitle || `${profile.displayName || profile.username} — BioLink`;
  const pageDesc = profile.seoDescription || profile.bio || `Check out ${profile.displayName || profile.username}'s biolink page`;

  return (
    <>
      <NextSeo
        title={pageTitle}
        description={pageDesc}
        canonical={`${siteUrl}/${profile.username}`}
        openGraph={{
          title: pageTitle,
          description: pageDesc,
          url: `${siteUrl}/${profile.username}`,
          type: "profile",
          images: profile.avatar ? [{ url: profile.avatar, width: 400, height: 400 }] : [],
        }}
        twitter={{
          cardType: profile.avatar ? "summary" : "summary",
          title: pageTitle,
          description: pageDesc,
        }}
      />

      <ProfileCard profile={profile} isPreview={false} />
    </>
  );
}

// ─── SSR: fetch profile server-side for SEO ───────────────────
export async function getServerSideProps({ params }) {
  const { username } = params;

  try {
    const { data } = await axios.get(`${API_URL}/profile/${username}`);
    return {
      props: { profile: data.profile, error: null },
    };
  } catch (err) {
    if (err.response?.status === 404) {
      return { props: { profile: null, error: "not_found" } };
    }
    return { props: { profile: null, error: "server_error" } };
  }
}
