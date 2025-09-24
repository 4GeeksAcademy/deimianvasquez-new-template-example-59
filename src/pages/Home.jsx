import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import useHead from "../hooks/useHead";

export const Home = () => {
	useHead({ 
		title: "Home | mi web deimian", 
		metaDescripcion:"Este es el Home de mi web que maneja los datios " })


	const { store } = useGlobalReducer()



	return (
		<div className="container">
			<div className="row">
				<div className="col-12">
					<h1>Mi aplicación</h1>
				</div>
				{
					store.rickCharacter.map((item) => {
						return (
							<div key={item.id} className="col-12 col-md-4 col-lg-3 mt-2">
								<div className="card">
									<img src={item.image} className="card-img-top" alt="..." />
									<div className="card-body">
										<h5 className="card-title">{item.name}</h5>

										<Link to={`/character/${item.id}`} className="btn btn-primary">More...</Link>
									</div>
								</div>
							</div>

						)
					})
				}
			</div>
		</div>
	);
};
