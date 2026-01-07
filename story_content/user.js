window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
window.Script1 = function()
{
  // PREVENT DUPLICATE INITIALIZATION
if (window.storylineSpeechEngine) {
    console.log("Speech engine already initialized.");
} else {
    window.storylineSpeechEngine = true;

    // GLOBAL VARIABLES TO STORE AUDIO DATA
    var audioChunks = [];
    var mediaRecorder;
    var audioBlob;
    var audioUrl;
    var recognition;

    // --- 1. SETUP SPEECH TO TEXT (Web Speech API) ---
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = true; 
        recognition.interimResults = true;
        recognition.lang = 'en-US'; // Set language here

        recognition.onresult = function(event) {
            var finalTranscript = '';
            for (var i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                }
            }
            
            // SEND TEXT TO STORYLINE
            if (finalTranscript.length > 0) {
                var player = GetPlayer();
                // Append new text to existing text (optional) or replace it
                var currentText = player.GetVar("TextEntry"); 
                player.SetVar("TextEntry", finalTranscript); 
            }
        };

        recognition.onerror = function(event) {
            console.log("Speech recognition error", event.error);
        };
    } else {
        alert("Speech Recognition is not supported in this browser. Please use Chrome or Edge.");
    }

    // --- 2. SETUP AUDIO RECORDING (MediaRecorder API) ---
    window.startStorylineRecording = function() {
        audioChunks = []; // Reset audio
        
        navigator.mediaDevices.getUserMedia({ audio: true })
            .then(stream => {
                // Start Speech Recognition
                if(recognition) recognition.start();

                // Start Audio Recording
                mediaRecorder = new MediaRecorder(stream);
                mediaRecorder.start();

                mediaRecorder.addEventListener("dataavailable", event => {
                    audioChunks.push(event.data);
                });

                mediaRecorder.addEventListener("stop", () => {
                    audioBlob = new Blob(audioChunks, { type: 'audio/mp3' });
                    audioUrl = URL.createObjectURL(audioBlob);
                });
                
                // Optional: Update status in Storyline
                GetPlayer().SetVar("StatusMessage", "Listening...");
            });
    };

    window.stopStorylineRecording = function() {
        if(recognition) recognition.stop();
        if(mediaRecorder && mediaRecorder.state !== 'inactive') {
            mediaRecorder.stop();
        }
        GetPlayer().SetVar("StatusMessage", "Recording Stopped.");
    };

    window.playStorylinePlayback = function() {
        if (audioUrl) {
            var audio = new Audio(audioUrl);
            audio.play();
            GetPlayer().SetVar("StatusMessage", "Playing...");
        } else {
            alert("No recording found to play back.");
        }
    };
}
}

window.Script2 = function()
{
  window.stopStorylineRecording();
}

window.Script3 = function()
{
  window.stopStorylineRecording();
}

window.Script4 = function()
{
  window.playStorylinePlayback();
}

window.Script5 = function()
{
  window.startStorylineRecording();

}

window.Script6 = function()
{
  // PREVENT DUPLICATE INITIALIZATION
if (window.storylineSpeechEngine) {
    console.log("Speech engine already initialized.");
} else {
    window.storylineSpeechEngine = true;

    // GLOBAL VARIABLES TO STORE AUDIO DATA
    var audioChunks = [];
    var mediaRecorder;
    var audioBlob;
    var audioUrl;
    var recognition;

    // --- 1. SETUP SPEECH TO TEXT (Web Speech API) ---
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        var SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        recognition = new SpeechRecognition();
        recognition.continuous = true; 
        recognition.interimResults = true;
        recognition.lang = 'en-US'; // Set language here

        recognition.onresult = function(event) {
            var finalTranscript = '';
            for (var i = event.resultIndex; i < event.results.length; ++i) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                }
            }
            
            // SEND TEXT TO STORYLINE
            if (finalTranscript.length > 0) {
                var player = GetPlayer();
                // Append new text to existing text (optional) or replace it
                var currentText = player.GetVar("TextEntry"); 
                player.SetVar("TextEntry", finalTranscript); 
            }
        };

        recognition.onerror = function(event) {
            console.log("Speech recognition error", event.error);
        };
    } else {
        alert("Speech Recognition is not supported in this browser. Please use Chrome or Edge.");
    }

    // --- 2. SETUP AUDIO RECORDING (MediaRecorder API) ---
    window.startStorylineRecording = function() {
        audioChunks = []; // Reset audio
        
        navigator.mediaDevices.getUserMedia({ audio: true })
            .then(stream => {
                // Start Speech Recognition
                if(recognition) recognition.start();

                // Start Audio Recording
                mediaRecorder = new MediaRecorder(stream);
                mediaRecorder.start();

                mediaRecorder.addEventListener("dataavailable", event => {
                    audioChunks.push(event.data);
                });

                mediaRecorder.addEventListener("stop", () => {
                    audioBlob = new Blob(audioChunks, { type: 'audio/mp3' });
                    audioUrl = URL.createObjectURL(audioBlob);
                });
                
                // Optional: Update status in Storyline
                GetPlayer().SetVar("StatusMessage", "Listening...");
            });
    };

    window.stopStorylineRecording = function() {
        if(recognition) recognition.stop();
        if(mediaRecorder && mediaRecorder.state !== 'inactive') {
            mediaRecorder.stop();
        }
        GetPlayer().SetVar("StatusMessage", "Recording Stopped.");
    };

    window.playStorylinePlayback = function() {
        if (audioUrl) {
            var audio = new Audio(audioUrl);
            audio.play();
            GetPlayer().SetVar("StatusMessage", "Playing...");
        } else {
            alert("No recording found to play back.");
        }
    };
}
}

window.Script7 = function()
{
  window.stopStorylineRecording();
}

window.Script8 = function()
{
  window.stopStorylineRecording();
}

window.Script9 = function()
{
  window.playStorylinePlayback();
}

window.Script10 = function()
{
  window.startStorylineRecording();

}

window.Script11 = function()
{
  // Create and play a polished clapping sound
(function() {
  const applause = new Audio("https://cdn.pixabay.com/audio/2022/10/09/audio_93e2c14208.mp3");
  applause.volume = 0.6; // Set volume from 0.0 (mute) to 1.0 (full)
  applause.play().catch(function(error) {
    console.log("Audio play blocked or failed:", error);
  });
})();

}

};
