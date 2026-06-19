import Layout from "../components/Layout/Layout";
import HeroBanner from "../components/HeroBanner/HeroBanner";
import ContinueWatching from "../components/ContinueWatching/ContinueWatching";

export default function Home() {
  return (
    <Layout>

      <HeroBanner />

      <ContinueWatching />

    </Layout>
  );
}