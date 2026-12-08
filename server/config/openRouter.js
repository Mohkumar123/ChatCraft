// import { raw } from "express";

// const openRouterUrl = "https://openrouter.ai/api/v1/chat/completions"

// const model="google/gemma-4-31b-it:free"
// const generateResponse=async (prompt)=>{
// const res= await fetch(openRouterUrl, {
//   method: 'POST',
//   headers: {
//     Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
//      // Optional. Site title for rankings on openrouter.ai.
//     'Content-Type': 'application/json',
//   },
//   body: JSON.stringify({
//     model: model,
//     messages: [
//         {role:"system",content:"you must return only valid raw JSON"},
//       {
//         role: 'user',
//         content: prompt,
//       },
//     ],
//     temperature:0.2
//   }),
// });
// if(!res.ok){
//     const err=await res.text()
//     throw new Error ("opernRouter err"+err)
// }

// const data = await res.json()
// return data.choices[0].message.content
// }

// export { generateResponse }


import { raw } from "express";

const openRouterUrl = "https://openrouter.ai/api/v1/chat/completions";

const models = [
  "google/gemma-4-31b-it:free",
  "openrouter/free",
];

const generateResponse = async (prompt) => {
  const res = await fetch(openRouterUrl, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      models: models,
      messages: [
        {
          role: "user",
          content: `You must return only valid raw JSON with no markdown fences or extra text.\n\n${prompt}`,
        },
      ],
      reasoning: { effort: "none" },
      temperature: 0.2,
    }),
  });
  if (!res.ok) {
    const err = await res.text();
    throw new Error("opernRouter err" + err);
  }

  const data = await res.json();
  return data.choices[0].message.content;
};

export { generateResponse };
