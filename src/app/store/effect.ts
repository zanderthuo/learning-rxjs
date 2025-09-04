import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { loadDepartment, loadDepartmentSuccess } from "./action";
import { map, mergeMap } from "rxjs";
import { Department } from "../service/department";


@Injectable()
export class DepartmentEffects {
  actions$ = inject(Actions);
  constructor(
    private departmentService: Department
  ) {}

  loadDepartments$ = createEffect(() =>
      this.actions$.pipe(
        ofType(loadDepartment),
        mergeMap(() =>
          this.departmentService.getDept().pipe(
            map((departments: any) =>
              loadDepartmentSuccess({ departments })
            )
          )
        )
      )
    );
}
