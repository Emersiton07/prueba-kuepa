// @import_models
import {Program } from "@app/models"

// @import_utilities
import { responseUtility } from "@core/utilities/responseUtility"

class ProgramService {
  
  
  constructor () {}

public async list (_params) {
    try{
      const where:any = {}
      
      if(_params.farm){
        where.farm = _params.farm
      }
      
      const programs = await Program.find(where)
      .sort({created_at:-1})
      .lean()
      
      return responseUtility.success({
        list:programs
      })
    } catch (error) {
      console.log('error', error)
    }
  }
}

export const programService = new ProgramService()
export { ProgramService }