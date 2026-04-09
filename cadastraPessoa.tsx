import React, { useState } from "react";
import {
    Text,
    View,
    TextInput,
    TouchableOpacity,
    Alert,
    ActivityIndicator,
} from 'react-native';

import { styles } from './style';

export default function Cadastrar() {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const [telefone, setTelefone] = useState('');
    const [datanascimento, setDatanascimento] = useState('');
    const [loading, setLoading] = useState(false);

    function getCadastrar() {
        if (!nome || !email || !telefone || !datanascimento) {
            return Alert.alert('Atenção', 'Digite os campos obrigatórios');
        }

        setLoading(true);

        setTimeout(() => {
            
            const dados = true;

            if (dados) {
                Alert.alert('Sucesso', 'Usuário cadastrado com sucesso :)');
            } else {
                Alert.alert('Erro', 'Usuário não cadastrado :(');
            }

            setLoading(false);
        }, 2000);
    }

    return (
        <View style={styles.container}>
        <View style={styles.line}>
            <View>
                <Text style={styles.baseText}>Cadastro de Clientes</Text>
            </View>

            <View style={styles.containerInput}>
                <View>
                    <TextInput
                        style={styles.input}
                        value={nome}
                        onChangeText={setNome}
                        placeholder="Nome"
                    />
                </View>

                <View>
                    <TextInput
                        style={styles.input}
                        value={email}
                        onChangeText={setEmail}
                        placeholder="E-mail"
                    />
                </View>

                <View>
                    <TextInput
                        style={styles.input}
                        value={telefone}
                        onChangeText={setTelefone}
                        placeholder="Telefone"
                    />
                </View>

                <View>
                    <TextInput
                        style={styles.input}
                        value={datanascimento}
                        onChangeText={setDatanascimento}
                        placeholder="Data de Nascimento"
                    />
                </View>

            </View>
            <View>
                <TouchableOpacity style={styles.button} onPress={getCadastrar}>
                    {loading ? (
                        <ActivityIndicator color={'#fff'} size='small' />
                    ) : (
                        <Text style={styles.textButton}>Cadastrar</Text>
                    )}
                </TouchableOpacity>
            </View>
            </View>
        </View>
    );
}