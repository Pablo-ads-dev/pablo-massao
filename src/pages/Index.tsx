import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { Link } from 'react-router-dom';

function Index() {
    //Retorna um olá mundo
    function olaMundo() {
        alert("Olá, Mundo!");
    }

    const [email, setEmail] = useState('');
    const [pToast, setPToast] = useState('');
    const [titleToast, setTitleToast] = useState('');
    const [typeToast, setTypeToast] = useState('');
    const [search, setSearch] = useState('');
    const [portfolio, setPortfolio] = useState([
        {
            id: 1,
            title: "Sistemas Financeiros",
            description: "App para gerenciamento de gastos pessoais"
        },
        {
            id: 2,
            title: "Sistemas para petShop",
            description: "App para gerenciamento de petShops ou agropecuarias"
        },
        {
            id: 3,
            title: "Sistemas chatBot Crm",
            description: "App para gerenciamento de relacionamentos interpessoais e transações"
        },
    ])

    function searchEvent(search: string) {
        setSearch(search);
    }

    function RegisterForm() {
        // Função para validar email
        const regexTest = useRegex(email);
        if (!regexTest) {
            showAlert("warning", "Preencha o campo email com um valor válido!", "Atenção");
            return;
        }

        if (email.length === 0) {
            showAlert("warning", "Preencha o campo email!", "Atenção");
            return;
        }

        if (!regexTest) {
            showAlert("warning", "Por favor insira um email válido!", "Atenção");
            return;
        }

        showAlert("success", "Email cadastrado com sucesso!", "Sucesso!");
        console.log(email);
        // Aqui você poderia enviar o email para uma API
    }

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

    function useRegex(input: string) {
        let regex = /[-A-Za-z0-9!#$%&'*+\/=?^_`{|}~]+(?:\.[-A-Za-z0-9!#$%&'*+\/=?^_`{|}~]+)*@(?:[A-Za-z0-9](?:[-A-Za-z0-9]*[A-Za-z0-9])?\.)+[A-Za-z0-9](?:[-A-Za-z0-9]*[A-Za-z0-9])?/i;
        return regex.test(input);
    }

    return (
        <>
            <header className="nav-bar-header">
                <div className="row content-center">
                    <div className="col">
                        <p>Title Header</p>
                    </div>
                    <div className="col">
                        <input type="text" id="search-bar" className="input-search" value={search} onChange={(e) => searchEvent(e.target.value)} placeholder="Pesquise..." />
                    </div>
                    <div className="col content-right gap-md">
                        <a className="link-header" onClick={() => olaMundo()}>Olá Mundo</a>
                        <a className="link-header">Link 2</a>
                        <Link to={'/login'} className="btn primary">Login</Link>
                    </div>
                </div>
            </header>
            <main>
                <section>
                    <div className="row padding-content">
                        <div className="col content-center direction-column">
                            <h1 className="headline-title">Pablo Massao</h1>
                            <h3 className="headline-description">Full-Stack</h3>
                        </div>
                        <div className="col content-center">
                            <img alt="" className="img-profile"></img>
                        </div>
                    </div>
                </section>
                <section className="parallax-projects content-center">
                    <h2 className="title-parallax-projects">Projetos</h2>
                </section>
                <section>
                    <h2>Meus Portfolios</h2>
                    <div id="myPortfolio" className="myPortfolio row gap-lg">
                        {
                            portfolio.map(i => (
                                <div key={i.id}>
                                    <h3>{i.title}</h3>
                                    <p>{i.description}</p>
                                </div>
                            ))
                        }
                    </div>
                </section>
                <section className="border-sections">
                    <div className="row gap-lg content-center">
                        <div className="btn-group">
                            <label>NewsLetter</label>
                            <input type="email" className="input-form" value={email} placeholder="Digite seu melhor email" onChange={(e) => setEmail(e.target.value)}></input>
                            <a className="btn primary" onClick={() => RegisterForm()}>Cadastrar</a>
                        </div>
                    </div>
                </section>
            </main>
            {pToast.length && titleToast.length && typeToast.length && (
                <div className={`toast ${typeToast}`}>
                    <div className="toast-close">
                        <a className="btn-close-toast"><i className="fa fa-close"></i></a>
                    </div>
                    <h3 className="toast-title toastTitle">{titleToast}</h3>
                    <p className="toast-text toastText">{pToast}</p>
                </div>)}
        </>
    )
}

export default Index
