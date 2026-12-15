import {Routes} from '@angular/router';
import {MocComponent} from './pages/moc/moc.component';
import {AboutComponent} from './pages/about/about.component';
import {SearchComponent} from './pages/search/search.component';
import {StartComponent} from './pages/start/start.component';
import {BlogOverviewComponent} from './pages/blog-overview/blog-overview.component';
import {CollectionOverviewComponent} from './pages/collection-overview/collection-overview.component';
import {CollectionComponent} from './pages/collection/collection.component';
import {OrbiterComponent} from './pages/orbiter/orbiter.component';
import {NotFoundComponent} from './pages/not-found/not-found.component';
import {InstructionViewerComponent} from "./pages/instruction-viewer/instruction-viewer.component";
import {BlogComponent} from './pages/blog/blog.component';
import {AdminComponent} from "./pages/admin/admin.component";
import {SuggestionsComponent} from "./pages/suggestions/suggestions.component";
import {PrivacyPolicyComponent} from "./pages/privacy-policy/privacy-policy.component";

export const routes: Routes = [
  {path: 'moc/:id/:name', component: MocComponent},
  {path: 'about', component: AboutComponent},
  {path: 'blog/:id/:name', component: BlogComponent},
  {path: 'instruction-viewer', component: InstructionViewerComponent},
  {path: 'instruction-viewer/:id/:version/:file', component: InstructionViewerComponent},
  {path: 'instruction-viewer/:id/:version/:file/:stepIndex', component: InstructionViewerComponent},
  {path: 'search', component: SearchComponent},
  {path: 'start', component: StartComponent},
  {path: 'suggestions', component: SuggestionsComponent},
  {path: 'privacy-policy', component: PrivacyPolicyComponent},
  {path: 'blog', component: BlogOverviewComponent},
  {path: 'collections', component: CollectionOverviewComponent},
  {path: 'collection/:id/:name', component: CollectionComponent},
  {path: 'orbiter', component: OrbiterComponent},
  {path: 'admin', component: AdminComponent},
  {path: '404', component: NotFoundComponent},
  {path: '', component: StartComponent},
  {path: '**', redirectTo: 'start'},
  /*{
    path: '**',
    redirectTo: ({url, queryParams, fragment}) => {
      const router = inject(Router);
      const paths = url.map(s => s.path).filter(p => p !== '');
      if (paths.length !== url.length) {
        return router.createUrlTree(paths, {queryParams, fragment: fragment ?? undefined});
      }
      return router.createUrlTree(['/start']);
    }
  }*/
];
