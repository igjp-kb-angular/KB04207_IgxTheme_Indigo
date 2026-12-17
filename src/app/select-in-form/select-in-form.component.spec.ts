import { FormsModule } from '@angular/forms';
import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';

import { SelectInFormComponent } from './select-in-form.component';
import {
    IgxSelectModule, IgxToggleModule, IgxButtonModule, IgxToastModule
} from 'igniteui-angular';

describe('SelectInFormComponent', () => {
    let component: SelectInFormComponent;
    let fixture: ComponentFixture<SelectInFormComponent >;

    beforeEach(async(() => {
        TestBed.configureTestingModule({
            declarations: [SelectInFormComponent],
            imports: [
                FormsModule,
                IgxSelectModule,
                IgxToggleModule,
                IgxButtonModule,
                IgxToastModule,
                NoopAnimationsModule,
            ]
        })
            .compileComponents();
    }));

    beforeEach(() => {
        fixture = TestBed.createComponent(SelectInFormComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
