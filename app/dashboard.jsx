import { CameraView, useCameraPermissions } from 'expo-camera';
import * as FileSystem from 'expo-file-system/legacy';
import { useRef, useState } from 'react';
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { askOllamaRecycle, ollamaConfig } from '../services/ollama';

export default function DashboardScreen() {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [loading, setLoading] = useState(false);
  const [imageUri, setImageUri] = useState('');
  const [question, setQuestion] = useState('How should I recycle this item?');
  const [response, setResponse] = useState('Capture an image and ask the assistant.');

  const captureAndAsk = async () => {
    if (!cameraRef.current || loading) {
      return;
    }

    try {
      setLoading(true);
      setResponse('Analyzing image with Ollama...');

      const photo = await cameraRef.current.takePictureAsync({ quality: 0.6, skipProcessing: true });
      setImageUri(photo.uri);

      // Placeholder where OpenCV preprocessing can be plugged in.
      const preparedImageUri = photo.uri;

      const base64Image = await FileSystem.readAsStringAsync(preparedImageUri, {
        encoding: FileSystem.EncodingType.Base64,
      });

      const answer = await askOllamaRecycle({
        base64Image,
        userPrompt: question,
      });

      setResponse(answer);
    } catch (error) {
      setResponse(`Error: ${error.message}`);
    } finally {
      setLoading(false);
    }
  };

  if (!permission) {
    return (
      <View style={styles.centered}>
        <Text>Checking camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.centered}>
        <Text style={styles.permissionText}>Camera permission is required for live image detection.</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Allow Camera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Recycle Assistant Dashboard</Text>
      <Text style={styles.meta}>Model: {ollamaConfig.model}</Text>
      <Text style={styles.meta}>Ollama URL: {ollamaConfig.baseUrl}</Text>

      <View style={styles.cameraWrap}>
        <CameraView style={styles.camera} facing="back" ref={cameraRef} />
      </View>

      <TextInput
        style={styles.input}
        multiline
        value={question}
        onChangeText={setQuestion}
        placeholder="Ask question about recycling..."
      />

      <TouchableOpacity style={styles.button} onPress={captureAndAsk}>
        <Text style={styles.buttonText}>Capture Live Image + Ask</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="small" color="#1f8f4e" style={styles.loader} />}

      {!!imageUri && <Image source={{ uri: imageUri }} style={styles.preview} />}

      <View style={styles.responseBox}>
        <Text style={styles.responseTitle}>Assistant Response</Text>
        <Text style={styles.responseText}>{response}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#eef7ef',
  },
  content: {
    padding: 16,
    paddingBottom: 30,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#224b34',
  },
  meta: {
    marginTop: 4,
    color: '#456b52',
    fontSize: 12,
  },
  cameraWrap: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 14,
    borderWidth: 1,
    borderColor: '#c6ddca',
  },
  camera: {
    width: '100%',
    height: 300,
  },
  input: {
    marginTop: 12,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#c5dcc7',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    minHeight: 64,
    textAlignVertical: 'top',
  },
  button: {
    backgroundColor: '#1f8f4e',
    marginTop: 12,
    borderRadius: 10,
    alignItems: 'center',
    paddingVertical: 12,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '700',
  },
  loader: {
    marginTop: 12,
  },
  preview: {
    marginTop: 12,
    width: '100%',
    height: 200,
    borderRadius: 10,
  },
  responseBox: {
    marginTop: 12,
    backgroundColor: '#ffffff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#d3e4d6',
    padding: 12,
  },
  responseTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#264f38',
    marginBottom: 6,
  },
  responseText: {
    color: '#2b4736',
    lineHeight: 20,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#eef7ef',
  },
  permissionText: {
    textAlign: 'center',
    marginBottom: 12,
    color: '#355f45',
  },
});
