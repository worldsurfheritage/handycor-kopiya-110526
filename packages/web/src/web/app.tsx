import { Switch, Route } from "wouter";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import HomePage from "./pages/index";
import ShowerPanelsPage from "./pages/shower-panels";
import SurfLifePage from "./pages/surf-life";
import OceanLightingPage from "./pages/ocean-lighting";
import DecorativeSurfboardsPage from "./pages/decorative-surfboards";
import ContactPage from "./pages/contact";
import DesignGuidePage from "./pages/design-guide";
import DesignGuideArticlePage from "./pages/design-guide-article";
import OurWorkPage from "./pages/our-work";
import JournalPage from "./pages/journal";
import JournalArticlePage from "./pages/journal-article";
export default function App() {
  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#FAF7F1" }}>
      <Navbar />
      <main>
        <Switch>
          <Route path="/" component={HomePage} />
          <Route path="/shower-panels" component={ShowerPanelsPage} />
          <Route path="/surf-life" component={SurfLifePage} />
          <Route path="/ocean-lighting" component={OceanLightingPage} />
          <Route path="/decorative-surfboards" component={DecorativeSurfboardsPage} />
          <Route path="/design-guide" component={DesignGuidePage} />
          <Route path="/design-guide/:slug" component={DesignGuideArticlePage} />
          <Route path="/our-work" component={OurWorkPage} />
          <Route path="/journal" component={JournalPage} />
          <Route path="/journal/:slug" component={JournalArticlePage} />
          <Route path="/contact" component={ContactPage} />
          <Route>
            <div style={{ textAlign: "center", padding: "160px 24px", backgroundColor: "#FAF7F1" }}>
              <h1 className="font-display" style={{ fontSize: 48, color: "#1F1F1F", marginBottom: 16 }}>404</h1>
              <p style={{ color: "#6D6A64", marginBottom: 24 }}>Page not found.</p>
              <a href="/" className="btn-primary">Back to Home</a>
            </div>
          </Route>
        </Switch>
      </main>
      <Footer />
    </div>
  );
}
