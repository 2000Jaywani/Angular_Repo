import { Component } from '@angular/core';
import { AdminComponent } from './Components/admin/admin.component';
import { UserComponent } from './Components/user/user.component';
import { DataBindingComponent } from "./Components/data-binding/data-binding.component";
import { SignalComponent } from "./Components/signal/signal.component";
import { ControlFlowComponent } from './Components/control-flow/control-flow.component';
import { AttributeComponent } from './Components/attribute/attribute.component';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { PhotosComponent } from './Components/photos/photos.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AdminComponent, UserComponent, DataBindingComponent, SignalComponent,
            ControlFlowComponent ,AttributeComponent ,RouterOutlet ,
            RouterLink , RouterLinkActive , PhotosComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular_demo';
}























// import { Component } from '@angular/core';
// import { RouterOutlet } from '@angular/router';
// import { AdminComponent } from './Components/admin/admin.component';
// import { UserComponent } from './Components/user/user.component';
// import { DataBindingComponent } from "./Components/data-binding/data-binding.component";
// import { SignalComponent } from "./Components/signal/signal.component";

// @Component({
//   selector: 'app-root',
//   imports: [RouterOutlet, AdminComponent, UserComponent, DataBindingComponent, SignalComponent],
//   templateUrl: './app.component.html',
//   styleUrl: './app.component.css'
// })
// export class AppComponent {
//   title = 'angular_demo';
// }
