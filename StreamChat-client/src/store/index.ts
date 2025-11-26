import { defineStore } from "pinia";
import {
  SendMessage,
  ConversationType,
  ServerDataType,
  TextContent,
} from "@/types/index";
import {
  sendMessageApi,
  queryTrainTicketsApi,
  queryWeatherApi,
  // receiveSseMessages,
} from "@/api/request";
import { scrollToBottom } from "@/utils/scroll";
import { nextTick } from "vue";

export const chatbotMessage = defineStore("chatbotMessage", {
  state: () => ({
    messages: [] as ConversationType,
    prohibit: false, // 大模型回复中，禁用其他按钮
    userScrolled: false, // 用户往下拉
  }),
  actions: {
    // action1：用户发信息
    async sendMessage(content: SendMessage) {
      this.messages.push({ role: "user", content });
      this.messages.push({ role: "assistant", content: "", progress: true }); // 需要先加入一条回复,状态为loading，后端要记得删最后一条，然后取最后一条才是用户的message
      this.userScrolled = false;
      this.prohibit = true; //大模型回复中，禁用其他按钮
      // await nextTick(); // 等 DOM 更新
      // scrollToBottom(); // ✅ 此时能滚动到底部

      // 请求：大模型回复
      await sendMessageApi({ chatMessages: this.messages });
      console.log("对话完毕了");
      let aiMessage = this.messages[this.messages.length - 1];
      aiMessage.progress = false; // 用不用都无所谓，因为action2已经关闭了
      console.log(this.messages);
      this.prohibit = false;
    },

    // action2：接收服务器端返回的信息
    async serverData(res: ServerDataType) {
      let aiMessage = this.messages[this.messages.length - 1]; // 大模型回复加入message中
      aiMessage.progress = false; // 关闭loading加载
      console.log(res);

      // ----------------大模型回复的是正常内容----------------
      if (res && res.type == "content") {
        console.log("***** 大模型回复的是正常内容 *****");
        res.data = res.data.replace(/undefined/g, "");
        aiMessage.content += res.data;
      }

      // ----------------大模型回复的是function----------------
      if (res && res.type == "function") {
        console.log("***** 大模型回复的是function *****");
        aiMessage["type"] = "function";
        // 1、若查询火车票
        if (res.functionName == "get_train_tickets") {
          const { date, departure, destination } = res.data;
          aiMessage.content = `正在为你查询${departure}到${destination}${date}出发的火车票`;
          const queryRes = await queryTrainTicketsApi({
            date,
            departure,
            destination,
          });
          if (queryRes.serviceCode == 200) {
            aiMessage.content = `以下是为你查询到的${departure}到${destination}${date}出发的火车票信息:`;
            aiMessage["functionName"] = "get_train_tickets";
            const filteredData = queryRes.data.filter(
              (item: { priceed: string }) => item.priceed !== "-"
            );
            aiMessage["toolData"] = filteredData;
            console.log(filteredData);
          } else {
            aiMessage.content = queryRes.msg;
          }
        }
        // 2、若查询天气
        if (res.functionName == "get_weather") {
          const { city } = res.data;
          console.log("这是city:", city);

          aiMessage.content = `正在为你查询${city}的天气`;
          const queryRes = await queryWeatherApi({ city: city });
          if (queryRes.serviceCode == 200) {
            aiMessage.content = `以下是为你查询到的${city}的天气信息：`;
            aiMessage["functionName"] = "get_weather";
            aiMessage["toolData"] = queryRes.data;
            console.log(queryRes.data);
          } else {
            aiMessage.content = queryRes.msg;
          }
        }
      }
    },
  },
});
