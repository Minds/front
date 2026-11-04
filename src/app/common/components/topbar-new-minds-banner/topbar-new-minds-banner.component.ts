import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EnvironmentSelectorService } from '../../../modules/devtools/environment-selector/environment-selector.service';
import {
  NEW_MINDS_BANNER_DISMISS_KEY,
  TopbarAlertService,
} from '../topbar-alert/topbar-alert.service';

/**
 * Invites active members who are not in Canary to try the new Minds. Display logic lives in TopbarAlertService
 * (shouldShowNewMindsAlert$), behind the `front-new-minds-canary-banner` PostHog flag, off until it is turned on.
 * Turning Canary on reloads the page; the www.minds.com Worker then sends Canary members to the new app, where a
 * one-time welcome explains it and "Back to classic Minds" is always in the side nav.
 */
@Component({
  selector: 'm-newMindsBanner',
  templateUrl: 'topbar-new-minds-banner.component.html',
  styleUrls: ['./topbar-new-minds-banner.component.ng.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopbarNewMindsBannerComponent {
  /** True while Canary is being turned on, so a second click does nothing. */
  protected inProgress: boolean = false;

  constructor(
    private environmentSelector: EnvironmentSelectorService,
    private topbarAlertService: TopbarAlertService
  ) {}

  /**
   * Turns Canary on (the account setting members already know) and reloads into it.
   * @returns { Promise<void> }
   */
  public async turnOnCanary(): Promise<void> {
    if (this.inProgress) return;
    this.inProgress = true;
    try {
      await this.environmentSelector.switchToEnvironment('canary');
    } catch (e) {
      console.error(e);
      this.inProgress = false;
    }
  }

  /**
   * Hides the invitation on this browser.
   * @returns { void }
   */
  public dismiss(): void {
    this.topbarAlertService.dismiss(NEW_MINDS_BANNER_DISMISS_KEY);
  }
}
