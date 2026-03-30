import { useState } from "react"
import { useNavigate } from "react-router-dom";
import supabase from "../utils/supabase";

export default function Auth() {
    type User = {
        email?: string,
        password?: string
    }
    const navigate = useNavigate();
    const [click, setClicks] = useState(0);
    const [login, setLogin] = useState(true);
    const [titleToast, setTitleToast] = useState('');
    const [typeToast, setTypeToast] = useState('');
    const [pToast, setPToast] = useState('');

    //Crie o useState de user e também cria a lista de usuários
    const [user, setUser] = useState<User>();
    const [users, setUsers] = useState<User[]>([]);

    function showAlert(type: string, text: string, title: string) {
        setPToast(text)
        setTitleToast(title)
        setTypeToast(type)
        setTimeout(() => {
            setPToast('')
            setTitleToast('')
            setTypeToast('')
        }, 5000);
    }

    async function handleRegister() {
        if (user?.email && user?.password) {
            setUsers([...users, user]);
            const { data, error } = await supabase.auth.signUp({
                email: user.email,
                password: user.password
            })
            console.log(data);
            if (error) {
                showAlert("warning", "Não foi possivel cadastrar o usuário!", "Atenção");
            } else {
                showAlert("success", "Usuário cadastrado!", "Sucesso!");
                alert('sucesso')
            }
        } else {
            showAlert("warning", "Não foi possivel cadastrar o usuário!", "Atenção");
        }
    }

    function loginUser() {
        let logged = users.find(
            u => u.email == user?.email && u.password === user?.password
        )
        if (logged) {
            showAlert("success", "Login realizado, redirecionando!", "Sucesso!");
            setTimeout(() => {
                navigate("/Dashboard")
            }, 5000);
        } else {
            showAlert("warning", "Preencha o campo email com um valor válido!", "Atenção");
        }
    }
    return (
        <>
            <main className="content-center padding-content">
                <section className="col content-center">

                    <div className="padding-content border-sections col" style={{ maxWidth: "400px" }}>
                        <div className="row direction-column gap-md content-center">
                            <h1 style={{ textAlign: "center", margin: 0 }}>Login</h1>

                            <input
                                type="email"
                                name="inputEmail"
                                className="input-form"
                                placeholder="Email"
                                onBlur={(e) => setUser({
                                    ...user, email: e.target.value
                                })}
                            />

                            <input
                                type="password"
                                name="inputPassword"
                                className="input-form"
                                placeholder="Senha"
                                onBlur={(e) => setUser({
                                    ...user, password: e.target.value
                                })} />
                            <div className="">
                                {(login) ?
                                    <button
                                        className="btn primary"
                                        onClick={loginUser}
                                    >
                                        Login
                                    </button>
                                    :
                                    <button
                                        className="btn primary"
                                        onClick={handleRegister}
                                    >
                                        Cadastrar
                                    </button>
                                }
                            </div>
                        </div>
                        <div className="btn-group">
                            {(login) ?
                                <a href="#" className="link-header" onClick={() => setLogin(false)}>Cadastre-se</a>
                                :
                                <a href="#" className="link-header" onClick={() => setLogin(true)}>Login</a>
                            }
                        </div>
                    </div>
                </section>
            </main>
        </>

    )
}