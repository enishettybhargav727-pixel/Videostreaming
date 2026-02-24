import OpenAI from "openai";
import {Openapikey} from './constant'


export const openai = new OpenAI({
  apiKey: Openapikey  ,
  dangerouslyAllowBrowser:true,
});
