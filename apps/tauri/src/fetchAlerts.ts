import axios from "axios";

const prodApiConfig = {
  // The response type is "" (for no alerts) or alerts json, so if "" we don't want to fail
  silentJSONParsing: true,

  method: "get",
  maxBodyLength: Infinity,
  url: "https://www.mako.co.il/Collab/amudanan/alerts.json",
  headers: {
    // If they want to rate limit me - so here is a filter for them to use
    "x-source-app": "Tzeva-Adom-App"
  }
};

/**
 * {
 *   "id": "133284761430000000",
 *   "cat": "1",
 *   "title": "ירי רקטות וטילים",
 *   "data": [
 *     "דקל",
 *     "כרם שלום",
 *     "יתד",
 *     "שדה אברהם"
 *   ],
 *   "desc": "היכנסו למרחב המוגן ושהו בו 10 דקות"
 * }
 */
// OR we get "" as string
export type RealPikudHaorefAPIAlertResponse = {
  id: string;
  cat: "1" | (string & {});
  title: string;
  data: Array<string>;
  desc: "היכנסו למרחב המוגן ושהו בו 10 דקות" | (string & {});
};

// {
//   "id": "133284764400000000",
//   "cat": "1",
//   "title": "ירי רקטות וטילים",
//   "data": [
//   "נירים"
// ],
//   "desc": "היכנסו למרחב המוגן ושהו בו 10 דקות"
// }

function generateRocketMock(data: Array<string>) {
  return {
    id: "133284768890000000",
    cat: "1",
    title: "ירי רקטות וטילים",
    data,
    desc: "היכנסו למרחב המוגן ושהו בו 10 דקות"
  };
}

type EmptyMakoAPIResponse = { id: string, data: [] };

/**
 * {
 *   "id": "133284768890000000",
 *   "cat": "1",
 *   "title": "ירי רקטות וטילים",
 *   "data": [
 *     "נחל עוז",
 *     "חולון",
 *     "ראשון לציון - מערב"
 *   ],
 *   "desc": "היכנסו למרחב המוגן ושהו בו 10 דקות"
 * }
 * @param fetch
 * @param onMessage
 */

export async function fetchAlerts(): Promise<
  RealPikudHaorefAPIAlertResponse | EmptyMakoAPIResponse
> {
  if (
    import.meta.env.NODE_ENV === "production" ||
    // @ts-ignore
    import.meta.env.VITE_USE_PRODUCTION_API === "true"
  ) {
    const apiResponse = await axios.request(prodApiConfig);
    const responseData: RealPikudHaorefAPIAlertResponse | EmptyMakoAPIResponse =
      apiResponse.data;

    return responseData;
  }
  switch (Date.now() % 6) {
    case 0:
      return generateRocketMock([
        "זיקים",
        "נחל עוז",
        "חולון",
        "ראשון לציון - מזרח",
        "אשקלון",
        "בית שמש",
        "יד מרדכי",
        "נירים",
        "כרם שלום",
        "ראשון לציון - מערב"
      ]);
    case 1:
      return generateRocketMock(["נחל עוז", "חולון"]);
    case 2:
      return generateRocketMock(["נחל עוז", "אשקלון"]);
    case 3:
      return generateRocketMock(["זיקים"]);
    case 4:
      return generateRocketMock([
        "זיקים",
        "נחל עוז",
        "חולון",
        "ראשון לציון - מזרח",
        "אשקלון",
        "בית שמש",
        "יד מרדכי",
        "נירים",
        "כרם שלום",
        "ראשון לציון - מערב"
      ]);
    case 5: {
      return {
        id: "1332847688900000001",
        cat: "2", //fake category
        title: "חדירת כלי טיס",
        data: ["יד מרדכי"],
        desc: "היכנסו למרחב המוגן ושהו בו 10 דקות"
      };
    }
    default:
      return "\n";
  }
}
