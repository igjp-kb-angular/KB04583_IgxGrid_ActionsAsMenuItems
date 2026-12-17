import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IGX_ACTION_STRIP_DIRECTIVES } from '@infragistics/igniteui-angular/action-strip';
import { IGX_GRID_DIRECTIVES } from '@infragistics/igniteui-angular/grids/grid';

interface Contact {
  ID: string;
  ContactName: string;
  IsActive: boolean;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IGX_GRID_DIRECTIVES, IGX_ACTION_STRIP_DIRECTIVES],
})
export class Home {
  protected readonly data: Contact[] = Array.from({ length: 10 }, (_, i) => ({
    ID: i.toString(),
    ContactName: `Name ${i}`,
    IsActive: true,
  }));
}
