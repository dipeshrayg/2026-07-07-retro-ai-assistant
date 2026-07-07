document.addEventListener('DOMContentLoaded', () => {
  const state = {
    userInput: '',
    aiResponse: '',
    generatedImageURL: ''
  };

  const userInputField = document.getElementById('user-input');
  const submitTextButton = document.getElementById('submit-text');
  const outputDisplay = document.getElementById('output-display');
  const aiOutput = document.getElementById('ai-output');
  const generateImageButton = document.getElementById('generate-image');
  const imageDisplay = document.getElementById('image-display');

  const updateAIOutput = (message) => {
    aiOutput.textContent = message;
    outputDisplay.scrollTop = outputDisplay.scrollHeight;
  };

  const processTextWithAI = async (input) => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return `AI says: ${input.split('').reverse().join('')} (Reversed)`;
  };

  const generateImageWithAI = async () => {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return 'https://via.placeholder.com/400x200.png?text=Generated+Image';
  };

  submitTextButton.addEventListener('click', async () => {
    state.userInput = userInputField.value.trim();

    if (state.userInput === '') {
      updateAIOutput('Please type a question or statement before submitting.');
      return;
    }

    updateAIOutput('Processing your input...');

    try {
      const response = await processTextWithAI(state.userInput);
      state.aiResponse = response;
      updateAIOutput(response);
    } catch (error) {
      updateAIOutput('An error occurred while processing your input. Please try again.');
      console.error('AI Text Processing Error:', error);
    }
  });

  generateImageButton.addEventListener('click', async () => {
    updateAIOutput('Generating image...');

    try {
      const imageURL = await generateImageWithAI();
      state.generatedImageURL = imageURL;

      imageDisplay.innerHTML = `<img src="${imageURL}" alt="Generated Image">`;
      imageDisplay.setAttribute('aria-hidden', 'false');
      updateAIOutput('Image generated successfully!');
    } catch (error) {
      updateAIOutput('An error occurred while generating the image. Please try again.');
      console.error('AI Image Generation Error:', error);
    }
  });

  userInputField.addEventListener('input', () => {
    state.userInput = userInputField.value;
    updateAIOutput(`Current Input: ${state.userInput}`);
  });

  updateAIOutput('Welcome to the Retro AI Assistant. Type your query below and see the magic happen!');
});