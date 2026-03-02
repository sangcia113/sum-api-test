import { Request, Response, NextFunction } from "express";
import { SumService } from "../services/sum.service";
import { SumRequest, SumResponse } from "../types/sum.types";

export class SumController {
  public static calculate(
    req: Request<{}, {}, SumRequest>,
    res: Response<SumResponse>,
    next: NextFunction
  ): void {
    try {
      const { a, b } = req.body;

      if (typeof a !== "number" || typeof b !== "number") {
        res.status(400).json({ result: NaN });
        return;
      }

      const result = SumService.calculate(a, b);

      res.status(200).json({ result });
    } catch (error) {
      next(error);
    }
  }
}