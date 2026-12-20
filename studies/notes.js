// The main portfolio and its embedded studies share this project index.
const technicalNotes = {
  13: [
    [
      "A multi-agent harness",
      "I built a system that gives agents access to hundreds of tools in Albert. One agent can gather evidence across millions of documents while another runs an analysis or updates a record.",
    ],
    [
      "Retrieval-augmented generation (RAG)",
      "An Excel spreadsheet needs its column headers to give a cell meaning. I kept that context with each row, split unstructured documents into searchable passages, and combined retrieval with structured queries and a knowledge graph. Source references let scientists check the answer.",
    ],
    [
      "Taking action",
      "A search returns evidence. A write changes platform data. The example lets you inspect the proposed change before it happens. All records here are fictional.",
    ],
  ],
  14: [
    [
      "What starts a run",
      "A schedule answers “when?” An event answers “what changed?” A weekly review can start every Monday. A new lab result can trigger a check as soon as it arrives.",
    ],
    [
      "Background execution",
      "The agent runs independently of the chat. It can read records, run code in a sandbox, and send the result back to Albert. This demo compresses the wait into a few seconds.",
    ],
  ],
  19: [
    [
      "Intent and tool selection",
      "I mapped requests to Albert actions. The agent has to identify the target record, choose the correct tool, and supply its arguments. A missing unit or an ambiguous name can change the meaning of a request.",
    ],
    [
      "Evaluation",
      "I used active learning to focus on uncertain examples. Checking the selected tool and its arguments separately helps distinguish a misunderstood request from an execution error.",
    ],
  ],
  22: [
    [
      "Visual decoding",
      "I explored how to condition a diffusion model on a pattern of fMRI responses. The signal provides clues about the scene. The image model supplies plausible details, so different samples can fit the same measurement.",
    ],
    [
      "Reading the demo",
      "The two landscapes use illustrative patterns in scene-selective cortex. The slider reveals a prepared image through noise. Neither the activity nor the reconstruction comes from a participant.",
    ],
    [
      "The reverse question",
      "My CMU project started with a photograph and predicted cortical responses. The linked experiment includes the original evaluation plots.",
    ],
  ],
  8: [
    [
      "From image to cortex",
      "I used the Algonauts 2023 data from eight participants in the Natural Scenes Dataset. Responses were standardized within scans and averaged across repeated presentations. The prediction target was a vector of responses at locations on the cortical surface.",
    ],
    [
      "Training a GAN",
      "The generator estimated the responses. A discriminator learned to distinguish estimates from recordings. I paired adversarial training with an L1 error term and experimented with separate discriminators for the two hemispheres. Directly optimizing correlation proved unstable.",
    ],
    [
      "Reading the dots",
      "These are ventral views from my region maps. Red dots illustrate patches selective for scenes, faces and written words. Many regions can respond to one image. Dot brightness and count are simulated. Each dot represents a patch of cortex. See my 2023 results for prediction correlations.",
    ],
  ],
  10: [
    [
      "Classical spike detection",
      "I high-pass filtered the voltage trace, applied a 250 µV threshold in the assignment, and extracted short windows around candidate spikes. Lowering the threshold lets more noise through.",
    ],
    [
      "Spike sorting",
      "I fit a three-component Gaussian mixture to 552 waveforms of 31 samples each. Expectation–maximization alternated between estimating cluster probabilities and updating the means, mixture weights and shared covariance. A waveform could belong partly to several clusters.",
    ],
  ],
  12: [
    [
      "Efficient fine-tuning",
      "I fine-tuned a transformer in PyTorch using low-rank adaptation (LoRA). Small trainable matrices adjust the model while the base weights stay frozen. Quantization and mixed precision helped reduce memory use.",
    ],
    [
      "Choosing candidates",
      "Compare the predictions with the measurements at the same cutoff. A false positive costs a lab test. A false negative can remove a promising candidate from the shortlist. The values here are simulated.",
    ],
  ],
  11: [
    [
      "Weight storage",
      "Multiply the number of parameters by the bits per weight, then divide by eight to get bytes. Moving from 32 bits to 8 cuts raw weight storage by a factor of four. Runtime memory also includes activations and other overhead.",
    ],
    [
      "CMU · 11-767",
      "I explored quantization, pruning and neural architecture search. The color bands illustrate lost precision. Measuring the effect on a real model requires accuracy and latency tests on the target device.",
    ],
  ],
  3: [
    [
      "A floor plan starts as a graph",
      "I encoded each room type as a one-hot vector and represented room connections as edges. That lets two homes with the same room list ask for different layouts. A kitchen might need to connect directly to the dining room.",
    ],
    [
      "House-GAN",
      "The graph conditions a generative adversarial network that predicts a spatial mask for each room. I used OpenCV to extract contours, then resized, rotated and aligned the generated footprint with the site boundary.",
    ],
    [
      "From rooms to furniture",
      "I passed the layout to an ArchiGAN furnishing stage based on pix2pix, a paired image-to-image GAN. I served the PyTorch models through Flask and used Google Cloud and Firebase. The browser draws example layouts locally.",
    ],
  ],
  5: [
    [
      "Learning visual similarity",
      "I trained a Siamese network in PyTorch. Shared weights map garments into a common feature space. Triplet loss pushes a matching pattern closer to an anchor than a mismatched pattern by a margin.",
    ],
    [
      "Hard negatives",
      "A shirt in the same color with a different weave makes a useful counterexample. I used hard negatives during training and indexed embeddings with Annoy to search roughly 100,000 images.",
    ],
  ],
  6: [
    [
      "Recognizing the game",
      "I trained a RegNet classifier on roughly 630,000 frames with data augmentation and a one-cycle learning-rate schedule. Identifying the game helps determine which visual cues matter.",
    ],
    [
      "Finding the moment",
      "I fine-tuned YOLOv5 to locate cues on screen. A cue has a position within a frame and a timestamp in the stream. The timeline illustrates how a detection can lead to a highlight clip.",
    ],
  ],
  4: [
    [
      "Separating shapes and colors",
      "I used Mask R-CNN to separate regions in an image and K-means to group similar colors. The cluster centers form a compact palette for a camouflage pattern.",
    ],
    [
      "Viewing the result",
      "The top-down illustration shows how a surface pattern changes perceived contrast. It does not measure camera detection rates.",
    ],
  ],
  7: [
    [
      "Three exposures",
      "The original glass plates recorded separate red, green and blue exposures. I shifted the channels into alignment and compared two scores, sum of squared differences and normalized cross-correlation.",
    ],
    [
      "Coarse to fine",
      "An image pyramid makes large offsets cheaper to find. I estimated a shift on a small image, scaled it up, then searched a narrow neighborhood at each finer resolution.",
    ],
  ],
  9: [
    [
      "CMU · 16-895",
      "In the generative vision seminar I studied diffusion models, variational autoencoders and normalizing flows. Each approaches the problem of sampling new images differently.",
    ],
    [
      "Denoising",
      "A forward process adds Gaussian noise in stages. A common training objective asks a U-Net to estimate the added noise at a randomly chosen timestep. Sampling applies repeated corrections starting from noise.",
    ],
    [
      "A different objective",
      "In a variational autoencoder, a KL divergence term encourages the encoder’s distribution to stay close to a prior. A reconstruction term rewards preserving details of the input.",
    ],
  ],
  16: [
    [
      "GAN inversion",
      "I searched for a latent code that could reconstruct a reference image. I compared Z, W and W+ spaces, using L-BFGS to optimize pixel differences and perceptual differences in VGG-19 features.",
    ],
    [
      "Editing with a sketch",
      "A mask selects the pixels where a colored stroke should guide the output. The generator fills in the surrounding details. The result depends on what the pretrained model can represent.",
    ],
  ],
  17: [
    [
      "Between two images",
      "In W+, each synthesis layer has its own style vector. I linearly interpolated the two sets of vectors using w(t) = (1 − t)w₀ + tw₁. I passed each code through the fixed generator G to obtain G(w(t)). The slider shows the 21 frames I rendered in 0.05 increments.",
    ],
    [
      "Related experiments",
      "I also trained a DCGAN with differentiable augmentation and explored unpaired translation with CycleGAN. The grid below shows generated cats from DCGAN training at iteration 15,200.",
    ],
  ],
  15: [
    [
      "Neural style transfer",
      "I used a pretrained VGG network to compare an output image with two references. Content loss matches spatial features. Style loss matches Gram matrices, which capture how often feature channels activate together.",
    ],
    [
      "Balancing losses",
      "Increasing the style weight gives the reference texture more influence over the optimized pixels. Strong texture can obscure the original subject.",
    ],
  ],
  18: [
    [
      "Poisson blending",
      "I preserved the source image’s local gradients while constraining the edge of the pasted region to meet the destination. Solving a sparse least-squares system recovers the new pixel values.",
    ],
    [
      "Why a seam can remain",
      "A smooth boundary can still leave a mismatch in lighting, scale or perspective. Look at the edges and the interior separately.",
    ],
  ],
  0: [
    [
      "ViT-Inception-GAN",
      "I used Inception-v3 features to give the generator context about the scene and a Vision Transformer as the discriminator. The discriminator evaluates the plausibility of the colorized output.",
    ],
    [
      "Testing the design",
      "I compared versions with and without the Inception embedding using imagery from COCO and Unsplash. A grayscale image can support several plausible palettes, so a convincing color need not match the original.",
    ],
  ],
  1: [
    [
      "Image recovery",
      "I studied generative recovery of images altered by adversarial perturbations. The aim was to preserve recognizable content while recovering the classifier’s original decision.",
    ],
    [
      "Reading the sign",
      "The marks and labels in this example are scripted. They illustrate how a change in the input could affect a prediction. No vehicle or driving system was tested here.",
    ],
  ],
  2: [
    [
      "Timing features",
      "Dwell time measures how long a key stays down. Flight time measures the gap from one release to the next press. Two people can type the same characters with different timing profiles.",
    ],
    [
      "Privacy",
      "Our work explored differential privacy during training and homomorphic encryption for inference. They address different concerns about what a trained model reveals and who can inspect a submitted sample.",
    ],
  ],
  21: [
    [
      "Generating portraits",
      "I trained a deep convolutional GAN to generate anime faces. A generator maps a 128-dimensional random vector to an image through transposed convolutions. A discriminator learns to distinguish generated examples from training images.",
    ],
    [
      "Training progress",
      "The frames come from my original training sequence. Look for the point where eye placement and face outlines become consistent across samples.",
    ],
  ],
  20: [
    [
      "Fine-tuning BERT",
      "I used Hugging Face Transformers and PyTorch to fine-tune BERT on IMDb reviews. Self-attention lets a word’s representation depend on nearby phrases, including negation.",
    ],
    [
      "Cross-entropy loss",
      "For each labeled review, the loss is the negative log of the probability assigned to the correct sentiment. A confident wrong answer carries a larger penalty.",
    ],
  ],
};
function renderTechnical(id) {
  const links =
    id === 8 || id === 22
      ? '<nav aria-label="Further reading"><a href="https://arxiv.org/abs/2301.03198" target="_blank" rel="noopener">Algonauts 2023 ↗</a><a href="https://pubmed.ncbi.nlm.nih.gov/28633321/" target="_blank" rel="noopener">Scenes ↗</a><a href="https://pubmed.ncbi.nlm.nih.gov/10094159/" target="_blank" rel="noopener">Faces ↗</a><a href="https://pubmed.ncbi.nlm.nih.gov/21592844/" target="_blank" rel="noopener">Words ↗</a></nav>'
      : "";
  const result =
    id === 17
      ? '<img loading="lazy" alt="Generated cat portraits from my DCGAN training run" src="art/DCGAN.png">'
      : "";
  return (
    '<details class="technical"><summary>Technical notes</summary><div>' +
    technicalNotes[id]
      .map(([h, p]) => "<div><h3>" + h + "</h3><p>" + p + "</p></div>")
      .join("") +
    "</div>" +
    result +
    links +
    "</details>"
  );
}
