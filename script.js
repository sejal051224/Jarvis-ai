let btn=document.querySelector("#btn")
let content=document.querySelector("#content")
function speak(text)
{
let text_speak=new SpeechSynthesisUtterance(text)
text_speak.rate=1
text_speak.pitch=1
text_speak.volume=1
text_speak.lang="hi-GB"
window.speechSynthesis.speak(text_speak)
}

function wishMe()
{
    let day=new Date()
    let hours=day.getHours()
    if(hours>=0 && hours<12)
    {
        speak("Good Morning sir")
    }
    else if(hours>=12 && hours <16)
    {
        speak("Good Afternoon sir")
    }
    else
    {
         speak("Good Evining sir")
    }
}
window.addEventListener('load',()=>{
    wishMe()
}
)


let speechRecognition= window.SpeechRecognition || window.webkitSpeechRecognition
let recognition =new SpeechRecognition()
recognition.onresult=(event)=>{
    let currentIndex=event.resultIndex
    let transcript=event.results[currentIndex][0].transcript
    content.innerText=transcript
    takeCommand(transcript.toLowerCase())}

btn.addEventListener("click",()=>{
    recognition.start()
    btn.computedStyleMap.display="none"
    voice.style.display="block"
}
)
function takeCommand(message)
{
     btn.computedStyleMap.display="flex"
     voice.style.display="none"
    if(message.includes("hello")||message.includes("hey"))
    {
        speak("hello mam ,what can i help you?")
    }
    else if(message.includes("who are you"))
    {
        speak("i am virtual assistant ,created by pranjali sejal")
    }
    else if(message.includes("open youtube"))
    {
        speak("opening youtube")
    
        window.open("https://www.youtube.com/","_blank")
    }
    else if(message.includes("open google"))
    {
        speak("opening google")
      
        window.open("https://www.google.com/", "_blank")
    }
    else if(message.includes("open calculator"))
    {
        speak("opening calculator")
      
        window.open("calculator://")
    }
    else if(message.includes("open whatsapp"))
    {
        speak("opening whatsapp")
      
        window.open("whatsapp://")
    }
    else if(message.includes("time"))
    {
        let time=new Date().toLocaleString(undefined,{hour:"numeric",minute:"numeric"})
            speak(time)
    }
     else if(message.includes("date"))
    {
        let date=new Date().toLocaleString(undefined,{day:"numeric",month:"long"})
            speak(date)
    }
    else
    {
        let finaltext="this is what i found on internet regarding" + message.replace("jarvis","") || 
        message.replace("zarvis","")

        speak(finaltext)

        window.open(`https://www.google.com/search?q=${message}`)
    
    }
}


