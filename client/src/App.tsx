import { domAnimation, LazyMotion } from "framer-motion";
import { Route, Switch } from "wouter";
import About from "./pages/About";
import Account from "./pages/Account";
import Admin from "./pages/Admin";
import BlogArticle from "./pages/BlogArticle";
import Collection from "./pages/Collection";
import Contact from "./pages/Contact";
import Home from "./pages/Home";
import Blog from "./pages/Blog";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <LazyMotion features={domAnimation}>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/account" component={Account} />
        <Route path="/admin" component={Admin} />
        <Route path="/collection" component={Collection} />
        <Route path="/contact" component={Contact} />
        <Route path="/blog/:id" component={BlogArticle} />
        <Route path="/blog" component={Blog} />
        <Route path="/404" component={NotFound} />
        <Route component={NotFound} />
      </Switch>
    </LazyMotion>
  );
}
