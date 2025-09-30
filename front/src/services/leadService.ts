import { get, post } from "../util/http"
const API = '/lead'


export class LeadService {
  private api: string

  constructor(api: string) {
    this.api = api
  }

  public async upsert(data: any) {
    const response = await post({
      api: `${this.api || API}/upsert`,
      options: { data },
    })
    return response
  }

  public async list ({_id}:{_id:string}) {
    return await get({api: `${this.api}/get/${_id}`})
  }

}

const leadService = new LeadService(API)
export default leadService

