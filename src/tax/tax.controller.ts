import { Controller, Get, Query } from "@nestjs/common";
import { TaxService } from "./tax.service";

const toNumber = (value?: string): number =>
  value === undefined || value === "" ? 0 : Number(value);

@Controller()
export class TaxController {
  constructor(private readonly taxService: TaxService) {}

  @Get("tax")
  getTax(
    @Query("group") group?: string,
    @Query("income") income?: string,
    @Query("land") land?: string,
    @Query("vat") vat?: string,
  ) {
    const tax = this.taxService.calculate(
      group,
      toNumber(income),
      toNumber(land),
      vat === "true",
    );
    return { group: Number(group), tax, currency: "UAH" };
  }

  @Get("health")
  health() {
    return { status: "ok" };
  }
}
