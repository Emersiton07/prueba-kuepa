import { get, post } from "../util/http"
const API = '/program'


export class ProgramService {
  private api: string

  constructor(api: string) {
    this.api = api
  }

  public async list () {
    return await get({api: this.api})
  }

}

const programService = new ProgramService(API)
export default programService

