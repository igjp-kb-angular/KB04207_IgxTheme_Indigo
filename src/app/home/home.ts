import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IgxButtonDirective } from '@infragistics/igniteui-angular/directives';
import { IgxDialogComponent } from '@infragistics/igniteui-angular/dialog';
import { IgxIconComponent } from '@infragistics/igniteui-angular/icon';
import {
  IgxInputDirective,
  IgxInputGroupComponent,
  IgxLabelDirective,
  IgxSuffixDirective,
} from '@infragistics/igniteui-angular/input-group';
import { IgxSelectComponent, IgxSelectItemComponent } from '@infragistics/igniteui-angular/select';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule,
    IgxButtonDirective,
    IgxDialogComponent,
    IgxIconComponent,
    IgxInputDirective,
    IgxInputGroupComponent,
    IgxLabelDirective,
    IgxSelectComponent,
    IgxSelectItemComponent,
    IgxSuffixDirective,
  ],
})
export class Home {
  protected readonly movies = ['The Matrix', 'Interstellar', 'Inception', 'Fight Club', 'Amadeus'];
  protected readonly movie = signal('');
  protected readonly fullName = signal('');
  protected readonly email = signal('');
}
