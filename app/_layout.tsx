import { useEffect, useRef, useState } from 'react'
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Animated
} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { Ionicons } from '@expo/vector-icons'

export default function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([])
  const [editingId, setEditingId] = useState(null)
  const fadeAnim = useRef(new Animated.Value(0)).current

  useEffect(() => {
    loadTasks()
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 700,
      useNativeDriver: true
    }).start()
  }, [])

  async function loadTasks() {
    const data = await AsyncStorage.getItem('tasks')
    if (data) setTasks(JSON.parse(data))
  }

  async function saveTasks(newTasks) {
    setTasks(newTasks)
    await AsyncStorage.setItem('tasks', JSON.stringify(newTasks))
  }

  function handleAddOrEdit() {
    if (task.trim() === '') return

    if (editingId) {
      const updated = tasks.map(item =>
        item.id === editingId ? { ...item, text: task } : item
      )
      saveTasks(updated)
      setEditingId(null)
    } else {
      saveTasks([{ id: Date.now().toString(), text: task }, ...tasks])
    }

    setTask('')
  }

  function handleEdit(item) {
    setTask(item.text)
    setEditingId(item.id)
  }

  function handleRemove(id) {
    saveTasks(tasks.filter(item => item.id !== id))
  }

  function renderItem({ item }) {
    return (
      <Animated.View style={styles.task}>
        <Text style={styles.taskText}>{item.text}</Text>

        <View style={styles.actions}>
          <TouchableOpacity onPress={() => handleEdit(item)}>
            <Ionicons name="pencil" size={22} color="#4CAF50" />
          </TouchableOpacity>

          <TouchableOpacity onPress={() => handleRemove(item.id)}>
            <Ionicons name="trash" size={22} color="#E53935" />
          </TouchableOpacity>
        </View>
      </Animated.View>
    )
  }

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Text style={styles.title}>Checklist</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite a tarefa"
          value={task}
          onChangeText={setTask}
        />

        <TouchableOpacity style={styles.addButton} onPress={handleAddOrEdit}>
          <Ionicons
            name={editingId ? 'checkmark' : 'add'}
            size={28}
            color="#fff"
          />
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6F8',
    padding: 20,
    paddingTop: 50
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20
  },
  input: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    marginRight: 10
  },
  addButton: {
    backgroundColor: '#4CAF50',
    width: 55,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center'
  },
  task: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    elevation: 2
  },
  taskText: {
    fontSize: 16,
    flex: 1
  },
  actions: {
    flexDirection: 'row',
    gap: 15,
    marginLeft: 10
  }
})
