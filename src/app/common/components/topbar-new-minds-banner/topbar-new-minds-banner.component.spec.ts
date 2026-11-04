import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TopbarNewMindsBannerComponent } from './topbar-new-minds-banner.component';
import { EnvironmentSelectorService } from '../../../modules/devtools/environment-selector/environment-selector.service';
import {
  NEW_MINDS_BANNER_DISMISS_KEY,
  TopbarAlertService,
} from '../topbar-alert/topbar-alert.service';

describe('TopbarNewMindsBannerComponent', () => {
  let comp: TopbarNewMindsBannerComponent;
  let fixture: ComponentFixture<TopbarNewMindsBannerComponent>;
  let environmentSelector: jasmine.SpyObj<EnvironmentSelectorService>;
  let topbarAlertService: jasmine.SpyObj<TopbarAlertService>;

  beforeEach(() => {
    environmentSelector = jasmine.createSpyObj<EnvironmentSelectorService>([
      'switchToEnvironment',
    ]);
    environmentSelector.switchToEnvironment.and.returnValue(Promise.resolve());
    topbarAlertService = jasmine.createSpyObj<TopbarAlertService>(['dismiss']);

    TestBed.configureTestingModule({
      declarations: [TopbarNewMindsBannerComponent],
      providers: [
        { provide: EnvironmentSelectorService, useValue: environmentSelector },
        { provide: TopbarAlertService, useValue: topbarAlertService },
      ],
    });

    fixture = TestBed.createComponent(TopbarNewMindsBannerComponent);
    comp = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(comp).toBeTruthy();
  });

  it('turns Canary on once, however often it is clicked', async () => {
    await comp.turnOnCanary();
    await comp.turnOnCanary();
    expect(environmentSelector.switchToEnvironment).toHaveBeenCalledOnceWith(
      'canary'
    );
  });

  it('can be tried again when turning Canary on fails', async () => {
    environmentSelector.switchToEnvironment.and.returnValue(
      Promise.reject(new Error('offline'))
    );
    await comp.turnOnCanary();
    await comp.turnOnCanary();
    expect(environmentSelector.switchToEnvironment).toHaveBeenCalledTimes(2);
  });

  it('dismisses with its own key', () => {
    comp.dismiss();
    expect(topbarAlertService.dismiss).toHaveBeenCalledWith(
      NEW_MINDS_BANNER_DISMISS_KEY
    );
  });
});
