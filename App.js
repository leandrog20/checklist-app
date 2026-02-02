import { useEffect, useState } from 'react'
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    loadTasks()
  }, [])

  async function loadTasks() {
    const data = await AsyncStorage.getItem('tasks')
    if (data) {
      setTasks(JSON.parse(data))
    }
  }

  async function saveTasks(newTasks) {
    setTasks(newTasks)
    await AsyncStorage.setItem('tasks', JSON.stringify(newTasks))
  }

  function addTask() {
    if (task.trim() === '') return
    const newTasks = [...tasks, { id: Date.now().toString(), text: task }]
    saveTasks(newTasks)
    setTask('')
  }

  function removeTask(id) {
    const newTasks = tasks.filter(item => item.id !== id)
    saveTasks(newTasks)
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checklist de Tarefas</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite uma tarefa"
          value={task}
          onChangeText={setTask}
        />
        <TouchableOpacity style={styles.button} onPress={addTask}>
          <Text style={styles.buttonText}>Adicionar</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.task} onPress={() => removeTask(item.id)}>
            <Text>{item.text}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 40
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center'
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginRight: 10,
    borderRadius: 5
  },
  button: {
    backgroundColor: '#4CAF50',
    padding: 10,
    borderRadius: 5,
    justifyContent: 'center'
  },
  buttonText: {
    color: '#fff'
  },
  task: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 5,
    marginBottom: 10
  }
})
