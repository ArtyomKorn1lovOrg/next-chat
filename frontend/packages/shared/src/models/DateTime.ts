import { DateHelper } from '@app/shared/utils';

export default class DateTime extends Date {
  public formatedTime(): string {
    return DateHelper.formatToHHMM(this);
  }

  public formatedDate(): string {
    return DateHelper.formatToDDMMYYYY(this);
  }

  public isToday(): boolean {
    return this.toDateString() === new DateTime().toDateString();
  }
}
