import { Routes } from '@angular/router';
import { AdminComponent } from './Components/admin/admin.component';
import { AttributeComponent } from './Components/attribute/attribute.component';
import { ControlFlowComponent } from './Components/control-flow/control-flow.component';
import { DataBindingComponent } from './Components/data-binding/data-binding.component';
import { SignalComponent } from './Components/signal/signal.component';
import { UserComponent } from './Components/user/user.component';
import { NotFoundComponent } from './Components/not-found/not-found.component';
import { PhotosComponent } from './Components/photos/photos.component';
export const routes: Routes = [

    {
        path:'',
        redirectTo:'app-data-binding',
        pathMatch:'full'
    },


    {
        path:'app-admin',
        component:AdminComponent
    },
    {
        path:'app-attribute',
        component:AttributeComponent
    },
    {
        path:'controlFlow',
        component:ControlFlowComponent
    },
    {
        path:'app-data-binding',
        component:DataBindingComponent
    },

    {
        path:'app-signal',
        component:SignalComponent
    },

    {
        path:'app-user',
        component:UserComponent
    },


    {
        path:'app-photos',
        component:PhotosComponent
    },


    {
        path:'**',
        component:NotFoundComponent
    }

];



