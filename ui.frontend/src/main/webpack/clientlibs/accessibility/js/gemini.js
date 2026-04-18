/*
 * Install the Generative AI SDK
 *
 * $ npm install @google/generative-ai
 *
 * See the getting started guide for more information
 * https://ai.google.dev/gemini-api/docs/get-started/node
 */

import {
    GoogleGenerativeAI,
    HarmCategory,
    HarmBlockThreshold,
} from "@google/generative-ai";

const apiKey = "AIzaSyBihjnFviwDj01OmEg3lsO2S3xt-nrOywg";
const genAI = new GoogleGenerativeAI(apiKey);

const model = genAI.getGenerativeModel({
    model: "gemini-1.5-pro",
});

const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 64,
    maxOutputTokens: 2048,
    responseMimeType: "text/plain",
};

export async function run(prompt) {
    const selectedWord = document.querySelector('.dictionary-popup-wrapper .dictionary-result .search-word')
    const responseEle = document.querySelector('.dictionary-popup-wrapper .dictionary-result .result-wrapper')
    selectedWord.innerHTML = prompt
    responseEle.innerHTML = "Loading..."
    const chatSession = model.startChat({
        generationConfig,
        // safetySettings: Adjust safety settings
        // See https://ai.google.dev/gemini-api/docs/safety-settings
        history: [
        ],
    });

    const result = await chatSession.sendMessage(prompt);
    console.log(result.response.text())
    appendResponse(prompt,result.response.text())
}


export function appendResponse(prompt,response){
    const responseEle = document.querySelector('.dictionary-popup-wrapper .dictionary-result .result-wrapper')
    let responseArray = response.split('**');
    let newResponse = "";
    for(let i=0; i<responseArray.length; i++){
        if(i === 0 || i%2 !== 1){
            newResponse += responseArray[i]
        }else{
            newResponse += "<br><b>"+responseArray[i]+"</b>"
        }
    }
    let newResponse2 = newResponse.split('*').join('<br>')
    responseEle.innerHTML = newResponse2
}