import { BadRequestException } from "@nestjs/common";
import { InvalidGroupException } from "./invalid-group.exception";
import { TaxService } from "./tax.service";

describe("TaxService", () => {
  let service: TaxService;

  beforeEach(() => {
    service = new TaxService();
  });

  it("група 1: фіксована сума", () => {
    expect(service.calculate(1)).toBe(332.8);
  });

  it("група 2: фіксована сума", () => {
    expect(service.calculate(2)).toBe(1729.4);
  });

  it("група 3: 5% від доходу", () => {
    expect(service.calculate(3, 100000)).toBe(5000);
  });

  it("група 3: 3% для платника ПДВ", () => {
    expect(service.calculate(3, 100000, 0, true)).toBe(3000);
  });

  it("група 3: нульовий дохід", () => {
    expect(service.calculate(3, 0)).toBe(0);
  });

  it("група 4: відсоток від оцінки землі", () => {
    expect(service.calculate(4, 0, 1_000_000)).toBe(9500);
  });

  it("група як рядок", () => {
    expect(service.calculate("2")).toBe(1729.4);
  });

  it.each([0, 5, -1, 100, "abc", "", null, undefined, 2.5, true])(
    "неіснуюча група %p кидає виняток",
    (bad) => {
      expect(() => service.calculate(bad)).toThrow(InvalidGroupException);
    },
  );

  it("від'ємний дохід кидає виняток", () => {
    expect(() => service.calculate(3, -1)).toThrow(BadRequestException);
  });
});
