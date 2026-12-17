import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { IgxActionStripModule, IgxGridModule } from 'igniteui-angular';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    IgxGridModule,
    IgxActionStripModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {
}
