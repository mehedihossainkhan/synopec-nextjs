import Link from "next/link";

const Header = () => {
    return (
        <>

            <section className="header-section">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-3">
                            <a href="#" className="header-logo">
                                <img src="img/logo/logo.svg" alt="logo"/>
                            </a>
                        </div>
                        <div className="col-xl-9 d-flex justify-content-end align-items-center">
                            <div className="header-menu p-r-50">
                                <ul>
                                    <li className="active">
                                        <a href="#">
                                            Home
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            Our Team
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            Catalogues
                                        </a>
                                    </li>
                                    <li>
                                        <a href="#">
                                            About Us
                                        </a>
                                    </li>
                                </ul>
                            </div>
                            <div className="header-search p-r-50">
                                <button>
                                    <i className="fa-regular fa-magnifying-glass"></i>
                                </button>
                            </div>
                            <div className="header-btn">
                                <a href="#">
                                    Visit Store
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    );
};

export default Header;