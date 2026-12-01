import { BadRequestException, Injectable } from "@nestjs/common";
import { InvalidGroupException } from "./invalid-group.exception";

export const LIVING_MINIMUM = 3328;
export const MINIMUM_WAGE = 8647;
export const GROUP1_RATE = 0.1;
export const GROUP2_RATE = 0.2;
export const GROUP3_RATE = 0.05;
export const GROUP3_RATE_VAT = 0.03;
export const GROUP4_DEFAULT_RATE = 0.0095;

const VALID_GROUPS = [1, 2, 3, 4];

const round2 = (n: number): number => Math.round(n * 100) / 100;

@Injectable()
export class TaxService {
  calculate(
    group: unknown,
    income = 0,
    landValue = 0,
    vatPayer = false,
  ): number {
    const g = this.parseGroup(group);

    if (!Number.isFinite(income) || !Number.isFinite(landValue)) {
      throw new BadRequestException(
        "Дохід і вартість землі мають бути числами",
      );
    }
    if (income < 0 || landValue < 0) {
      throw new BadRequestException(
        "Дохід і вартість землі не можуть бути від'ємними",
      );
    }

    switch (g) {
      case 1:
        return round2(LIVING_MINIMUM * GROUP1_RATE);
      case 2:
        return round2(MINIMUM_WAGE * GROUP2_RATE);
      case 3:
        return round2(income * (vatPayer ? GROUP3_RATE_VAT : GROUP3_RATE));
      default:
        return round2(landValue * GROUP4_DEFAULT_RATE);
    }
  }

  private parseGroup(group: unknown): number {
    if (typeof group !== "number" && typeof group !== "string") {
      throw new InvalidGroupException(group);
    }
    if (typeof group === "string" && group.trim() === "") {
      throw new InvalidGroupException(group);
    }
    const n = Number(group);
    if (!Number.isInteger(n) || !VALID_GROUPS.includes(n)) {
      throw new InvalidGroupException(group);
    }
    return n;
  }
}
