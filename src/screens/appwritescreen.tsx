import React, { useState } from 'react'
import { StyleSheet, View, TextInput, Text, TouchableOpacity, Image, Alert } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { handlemployeedata } from '../appwriteservice/employeeservices';

function AppWriteScreen() {

    const [Name, setName] = useState('');
    const [Employee_No, setEmployeeno] = useState('');
    const [Department, setDepartment] = useState('');
    const [employee_performance, setempperformance] = useState('');
    const [employee_joining_date, setempjoiningdate] = useState('');

    const handlemployeedatasave = async () => {
        if (
            !Name ||
            !Employee_No ||
            !Department ||
            !employee_performance ||
            !employee_joining_date
        ) {
            Alert.alert("Required Field", "Please fill all required fields");
            return;
        }

        try {
            await handlemployeedata({
                Name,
                Employee_No,
                Department,
                employee_performance,
                employee_joining_date
            })

            Alert.alert("Data Saved", "Your Employee Data Save Successfully")
        }

        catch (error) {
            Alert.alert('Error', 'Failed to store data');

        }

    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Employee Data</Text>
            <View style={styles.inputWrapper}>
                <Image
                    source={require('../../assets/images/icons8-name-50.png')} // your image
                    style={styles.icon}
                />

                <TextInput
                    placeholder="Full Name"
                    style={styles.input}
                    value={Name}
                    onChangeText={setName}
                    placeholderTextColor="#999"
                />
            </View>

            <View style={styles.inputWrapper}>
                <Image
                    source={require('../../assets/images/icons8-employee-50.png')} // your image
                    style={styles.icon}
                />

                <TextInput
                    placeholder="Employee Number"
                    style={styles.input}
                    value={Employee_No}
                    onChangeText={setEmployeeno}
                    placeholderTextColor="#999"
                />
            </View>

            <View style={styles.inputWrapper}>
                <Image
                    source={require('../../assets/images/icons8-department-50.png')} // your image
                    style={styles.icon}
                />

                <TextInput
                    placeholder="Department"
                    style={styles.input}
                    value={Department}
                    onChangeText={setDepartment}
                    placeholderTextColor="#999"
                />
            </View>

            <View style={styles.inputWrapper}>
                <Image
                    source={require('../../assets/images/icons8-performance-50.png')} // your image
                    style={styles.icon}
                />

                <TextInput
                    placeholder="Employee Performance"
                    style={styles.input}
                    value={employee_performance}
                    onChangeText={setempperformance}
                    placeholderTextColor="#999"
                />
            </View>

            <View style={styles.inputWrapper}>
                <Image
                    source={require('../../assets/images/icons8-calendar-50.png')} // your image
                    style={styles.icon}
                />

                <TextInput
                    placeholder="Employee Joining Date"
                    style={styles.input}
                    value={employee_joining_date}
                    onChangeText={setempjoiningdate}
                    placeholderTextColor="#999"
                />
            </View>

            <TouchableOpacity style={styles.button} onPress={handlemployeedatasave} >
                <Text style={styles.buttonText}>Add Employee Data</Text>
            </TouchableOpacity>

        </View>
    )
}

export default AppWriteScreen

const styles = StyleSheet.create({

    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#f2f2f2'
    },

    title: {
        fontSize: 30,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 20,
        marginTop: 30
    },

    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 10,
        paddingHorizontal: 10,
        height: 50,
        marginBottom: 15
    },
    icon: {
        width: 20,
        height: 20,
        marginRight: 10,
        resizeMode: 'contain',
    },
    input: {
        flex: 1,
        fontSize: 16,
    },

    button: {
        height: 50,
        width: '100%',
        backgroundColor: '#fecb01',
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 3,
        padding: 10
    },
    buttonText: {
        color: '#010000',
        fontSize: 13,
        fontWeight: '600',
    },
})