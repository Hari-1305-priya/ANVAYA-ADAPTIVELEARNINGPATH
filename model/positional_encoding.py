# ✅ Import required libraries
import numpy as np
import tensorflow as tf
from tensorflow.keras import layers

# ✅ Define custom PositionalEncoding layer for sequence modeling (e.g., Transformers)
class PositionalEncoding(layers.Layer):
    def __init__(self, d_model, max_len, **kwargs):
        super().__init__(**kwargs)

        # d_model: dimensionality of the model/embedding
        self.d_model = d_model

        # max_len: maximum sequence length expected
        self.max_len = max_len

        # ✅ Create a matrix of shape (max_len, 1) for position indices: [0, 1, 2, ..., max_len-1]
        pos = np.arange(max_len)[:, np.newaxis]

        # ✅ Create a matrix of shape (1, d_model) for each embedding dimension
        i = np.arange(d_model)[np.newaxis, :]

        # ✅ Compute the angle rates for the sine and cosine formulas
        angle_rates = 1 / np.power(10000, (2 * (i // 2)) / np.float32(d_model))

        # ✅ Apply angle rates to each position to get the angle radians
        angle_rads = pos * angle_rates

        # ✅ Initialize positional encoding matrix
        pos_encoding = np.zeros((max_len, d_model))

        # ✅ Apply sin to even-indexed dimensions (0, 2, 4, ...)
        pos_encoding[:, 0::2] = np.sin(angle_rads[:, 0::2])

        # ✅ Apply cos to odd-indexed dimensions (1, 3, 5, ...)
        pos_encoding[:, 1::2] = np.cos(angle_rads[:, 1::2])

        # ✅ Add batch dimension and cast to float32 for use in TensorFlow
        self.pos_encoding = tf.cast(pos_encoding[np.newaxis, ...], dtype=tf.float32)

    # ✅ Add positional encoding to input embeddings
    def call(self, x):
        # x shape: (batch_size, seq_len, d_model)
        return x + self.pos_encoding[:, :tf.shape(x)[1], :]

    # ✅ Ensure custom layer can be serialized/deserialized by returning its config
    def get_config(self):
        config = super().get_config()
        config.update({
            "d_model": self.d_model,
            "max_len": self.max_len
        })
        return config
